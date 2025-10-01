import { FormatType, ScriptureTuple, BookMetaDict } from '../types';
import { BOOK_META, VOLUME_META, BASE_URL } from '../constants/scriptureData';

// --- HELPER FUNCTIONS ---

/**
 * Expands a string of verse ranges (e.g., "1,3-5,p7") into a list of numbers.
 */
const expandVerseRanges = (spec: string): number[] => {
    const verses = new Set<number>();
    if (!spec) return [];

    spec.split(',').forEach(part => {
        const cleanPart = part.trim().replace(/^p/i, '');
        if (cleanPart.includes('-')) {
            const [start, end] = cleanPart.split('-').map(Number);
            if (!isNaN(start) && !isNaN(end)) {
                for (let i = start; i <= end; i++) {
                    verses.add(i);
                }
            }
        } else {
            const verseNum = Number(cleanPart);
            if (!isNaN(verseNum)) {
                verses.add(verseNum);
            }
        }
    });
    return Array.from(verses).sort((a, b) => a - b);
};

/**
 * Converts a sorted list of verse numbers to a compact reference string (e.g., [1,2,3,5] -> "1-3,5").
 */
const verseListToRef = (verses: number[]): string => {
    if (verses.length === 0) return '';
    const sorted = [...new Set(verses)].sort((a, b) => a - b);
    
    const ranges: string[] = [];
    let start = sorted[0];
    let end = sorted[0];

    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] === end + 1) {
            end = sorted[i];
        } else {
            ranges.push(start === end ? `${start}` : `${start}-${end}`);
            start = end = sorted[i];
        }
    }
    ranges.push(start === end ? `${start}` : `${start}-${end}`);
    return ranges.join(',');
};


/**
 * Converts a sorted list of verse numbers to a URL ID string (e.g., [1,2,3,5] -> "p1-p3,p5").
 */
const verseListToUrlId = (verses: number[]): string => {
    if (verses.length === 0) return '';
    const sorted = [...new Set(verses)].sort((a, b) => a - b);

    const ranges: string[] = [];
    let start = sorted[0];
    let end = sorted[0];

    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i] === end + 1) {
            end = sorted[i];
        } else {
            ranges.push(start === end ? `p${start}` : `p${start}-p${end}`);
            start = end = sorted[i];
        }
    }
    ranges.push(start === end ? `p${start}` : `p${start}-p${end}`);
    return ranges.join(',');
};


/**
 * Finds the key for a book's metadata by its title (case-insensitive).
 */
const findBookMetaKey = (bookTitle: string, bookMeta: BookMetaDict): string => {
    const cleanBookTitle = bookTitle.trim().toLowerCase();
    for (const key in bookMeta) {
        const meta = bookMeta[key];
        const titles = [
            meta.book_title,
            meta.book_long_title,
            meta.book_short_title
        ];
        for (const title of titles) {
            if (title && title.trim().toLowerCase() === cleanBookTitle) {
                return key;
            }
        }
    }
    throw new Error(`No match found for book '${bookTitle}'.`);
};

// --- CORE CONVERSION FUNCTIONS ---

// 1. Reference -> Tuples
const scriptureRefToTuples = (ref: string): ScriptureTuple[] => {
    const tuples: ScriptureTuple[] = [];
    let currentBookMetaKey: string | null = null;
    let currentChapter: number | null = null;

    const blocks = ref.split(';').map(p => p.trim()).filter(Boolean);

    for (const block of blocks) {
        let remainder = block;
        const bookMatch = block.match(/^([\d\sA-Za-z.&-]+?)\s+(\d.*)$/);
        
        if (bookMatch) {
            const bookTitle = bookMatch[1];
            remainder = bookMatch[2];
            currentBookMetaKey = findBookMetaKey(bookTitle, BOOK_META);
        }

        if (!currentBookMetaKey) {
            throw new Error(`Could not determine the book for reference block: "${block}"`);
        }

        const parts = remainder.split(':');
        let versesSpec: string;
        if (parts.length > 1) {
            const chapPart = parts[0].trim();
            versesSpec = parts.slice(1).join(':').trim();
            const chapterNum = parseInt(chapPart, 10);
            if (isNaN(chapterNum)) {
                throw new Error(`Invalid chapter number in "${remainder}"`);
            }
            currentChapter = chapterNum;
        } else {
            versesSpec = remainder.trim();
        }

        if (currentChapter === null) {
            throw new Error(`Could not determine the chapter for verse(s): "${versesSpec}"`);
        }
        
        const verses = expandVerseRanges(versesSpec);
        const bookMeta = BOOK_META[currentBookMetaKey];

        for (const v of verses) {
            tuples.push([bookMeta.volume_lds_url, currentBookMetaKey, currentChapter, v]);
        }
    }
    return tuples;
};

// 2. Hyperlink -> Tuples
const scriptureUrlToTuples = (urlStr: string): ScriptureTuple[] => {
    try {
        const url = new URL(urlStr);
        const segments = url.pathname.split('/').filter(Boolean);
        const [volSlug, bookSlug, chapPart] = segments.slice(-3);
        
        if (!volSlug || !bookSlug || !chapPart) {
             throw new Error('URL path is missing required segments (volume/book/chapter).');
        }

        let chapterStr = chapPart;
        const verseSpecs: string[] = [];

        if (chapPart.includes('.')) {
            const parts = chapPart.split('.');
            chapterStr = parts[0];
            verseSpecs.push(parts.slice(1).join('.'));
        }

        const chapter = parseInt(chapterStr, 10);
        if (isNaN(chapter)) throw new Error(`Invalid chapter in URL path: ${chapPart}`);

        const idParam = url.searchParams.get('id');
        if (idParam) {
            verseSpecs.push(idParam);
        }

        if (verseSpecs.length === 0) {
            return []; // Whole chapter link
        }
        
        const verses = new Set<number>();
        verseSpecs.forEach(spec => {
            expandVerseRanges(spec).forEach(v => verses.add(v));
        });

        const sortedVerses = Array.from(verses).sort((a,b) => a - b);
        return sortedVerses.map(v => [volSlug, bookSlug, chapter, v]);
    } catch (e) {
        if (e instanceof TypeError) { // Invalid URL
            throw new Error('Invalid URL format.');
        }
        throw e; // Re-throw other errors
    }
};

// 3. Tuples -> Reference
const scriptureTuplesToRef = (tuples: ScriptureTuple[]): string => {
    if (!tuples.length) return "";

    const byChapter = new Map<string, number[]>();
    const chapterOrder: { key: string, vol: string, book: string, chap: number }[] = [];

    for (const [vol, book, chap, verse] of tuples) {
        const key = `${vol}|${book}|${chap}`;
        if (!byChapter.has(key)) {
            byChapter.set(key, []);
            chapterOrder.push({ key, vol, book, chap });
        }
        byChapter.get(key)!.push(verse);
    }
    
    chapterOrder.sort((a, b) => {
        const volIdA = VOLUME_META[a.vol]?.volume_id ?? 99;
        const volIdB = VOLUME_META[b.vol]?.volume_id ?? 99;
        if (volIdA !== volIdB) return volIdA - volIdB;

        const bookIdA = BOOK_META[a.book]?.book_id ?? 999;
        const bookIdB = BOOK_META[b.book]?.book_id ?? 999;
        if (bookIdA !== bookIdB) return bookIdA - bookIdB;

        return a.chap - b.chap;
    });

    return chapterOrder.map(({ key, book, chap }) => {
        const verses = byChapter.get(key)!;
        const bookTitle = BOOK_META[book]?.book_title ?? book;
        return `${bookTitle} ${chap}:${verseListToRef(verses)}`;
    }).join('; ');
};

// 4. Tuples -> Hyperlink
const scriptureTuplesToUrl = (tuples: ScriptureTuple[], lang: string = "eng"): string => {
    if (!tuples.length) return "";
    
    const byChapter = new Map<string, number[]>();
    const chapterOrder: { key: string, vol: string, book: string, chap: number }[] = [];

    for (const [vol, book, chap, verse] of tuples) {
        const key = `${vol}|${book}|${chap}`;
        if (!byChapter.has(key)) {
            byChapter.set(key, []);
            chapterOrder.push({ key, vol, book, chap });
        }
        byChapter.get(key)!.push(verse);
    }

    chapterOrder.sort((a, b) => {
        // Sorting logic as in scriptureTuplesToRef
        const volIdA = VOLUME_META[a.vol]?.volume_id ?? 99;
        const volIdB = VOLUME_META[b.vol]?.volume_id ?? 99;
        if (volIdA !== volIdB) return volIdA - volIdB;
        const bookIdA = BOOK_META[a.book]?.book_id ?? 999;
        const bookIdB = BOOK_META[b.book]?.book_id ?? 999;
        if (bookIdA !== bookIdB) return bookIdA - bookIdB;
        return a.chap - b.chap;
    });

    return chapterOrder.map(({ vol, book, chap }) => {
        const verses = byChapter.get(`${vol}|${book}|${chap}`)!;
        const sortedVerses = [...new Set(verses)].sort((a, b) => a - b);
        const id = verseListToUrlId(sortedVerses);
        const firstVerse = sortedVerses[0] || 1;
        return `${BASE_URL}/${vol}/${book}/${chap}?lang=${lang}&id=${id}#p${firstVerse}`;
    }).join('\n');
};

// --- MASTER CONVERTER ---
export const convert = (input: string, from: FormatType, to: FormatType): string => {
    if (from === to) return input;
    
    let tuples: ScriptureTuple[];

    // Step 1: Convert input to intermediate tuple format
    switch (from) {
        case FormatType.Reference:
            tuples = scriptureRefToTuples(input);
            break;
        case FormatType.Hyperlink:
            tuples = scriptureUrlToTuples(input);
            break;
        case FormatType.Tuple:
            try {
                tuples = JSON.parse(input);
                if (!Array.isArray(tuples) || !tuples.every(t => Array.isArray(t) && t.length === 4)) {
                    throw new Error();
                }
            } catch {
                throw new Error("Invalid tuple format. Must be a valid JSON array of [string, string, number, number] arrays.");
            }
            break;
        default:
            throw new Error(`Unsupported input format: ${from}`);
    }

    // Step 2: Convert from tuples to target format
    switch (to) {
        case FormatType.Reference:
            return scriptureTuplesToRef(tuples);
        case FormatType.Hyperlink:
            return scriptureTuplesToUrl(tuples);
        case FormatType.Tuple:
            return JSON.stringify(tuples, null, 2);
        default:
            throw new Error(`Unsupported output format: ${to}`);
    }
};