import { BookMetaDict, VolumeMetaDict } from '../types';

export const BASE_URL = 'https://www.churchofjesuschrist.org/study/scriptures';

export const VOLUME_META: VolumeMetaDict = {
    'ot': {
        'volume_id': 1, 'volume_title': 'Old Testament', 'volume_long_title': 'The Old Testament',
        'volume_subtitle': '', 'volume_short_title': 'OT'
    },
    'nt': {
        'volume_id': 2, 'volume_title': 'New Testament', 'volume_long_title': 'The New Testament',
        'volume_subtitle': 'Of our Lord and Saviour Jesus Christ', 'volume_short_title': 'NT'
    },
    'bofm': {
        'volume_id': 3, 'volume_title': 'Book of Mormon', 'volume_long_title': 'The Book of Mormon',
        'volume_subtitle': 'Another Testament of Jesus Christ', 'volume_short_title': 'BoM'
    },
    'dc-testament': {
        'volume_id': 4, 'volume_title': 'Doctrine and Covenants', 'volume_long_title': 'The Doctrine and Covenants',
        'volume_subtitle': '', 'volume_short_title': 'D&C'
    },
    'pgp': {
        'volume_id': 5, 'volume_title': 'Pearl of Great Price', 'volume_long_title': 'The Pearl of Great Price',
        'volume_subtitle': '', 'volume_short_title': 'PGP'
    }
};

export const BOOK_META: BookMetaDict = {
    'gen': {
        'book_id': 1, 'book_title': 'Genesis', 'book_long_title': 'The First Book of Moses called Genesis',
        'book_subtitle': '', 'book_short_title': 'Gen.', 'volume_lds_url': 'ot'
    },
    'ex': {
        'book_id': 2, 'book_title': 'Exodus', 'book_long_title': 'The Second Book of Moses called Exodus',
        'book_subtitle': '', 'book_short_title': 'Ex.', 'volume_lds_url': 'ot'
    },
    'lev': {
        'book_id': 3, 'book_title': 'Leviticus', 'book_long_title': 'The Third Book of Moses called Leviticus',
        'book_subtitle': '', 'book_short_title': 'Lev.', 'volume_lds_url': 'ot'
    },
    'num': {
        'book_id': 4, 'book_title': 'Numbers', 'book_long_title': 'The Fourth Book of Moses called Numbers',
        'book_subtitle': '', 'book_short_title': 'Num.', 'volume_lds_url': 'ot'
    },
    'deut': {
        'book_id': 5, 'book_title': 'Deuteronomy', 'book_long_title': 'The Fifth Book of Moses called Deuteronomy',
        'book_subtitle': '', 'book_short_title': 'Deut.', 'volume_lds_url': 'ot'
    },
    'josh': {
        'book_id': 6, 'book_title': 'Joshua', 'book_long_title': 'The Book of Joshua',
        'book_subtitle': '', 'book_short_title': 'Josh.', 'volume_lds_url': 'ot'
    },
    'judg': {
        'book_id': 7, 'book_title': 'Judges', 'book_long_title': 'The Book of Judges',
        'book_subtitle': '', 'book_short_title': 'Judg.', 'volume_lds_url': 'ot'
    },
    'ruth': {
        'book_id': 8, 'book_title': 'Ruth', 'book_long_title': 'The Book of Ruth',
        'book_subtitle': '', 'book_short_title': 'Ruth', 'volume_lds_url': 'ot'
    },
    '1-sam': {
        'book_id': 9, 'book_title': '1 Samuel', 'book_long_title': 'The First Book of Samuel',
        'book_subtitle': 'Otherwise called the First Book of the Kings', 'book_short_title': '1 Sam.', 'volume_lds_url': 'ot'
    },
    '2-sam': {
        'book_id': 10, 'book_title': '2 Samuel', 'book_long_title': 'The Second Book of Samuel',
        'book_subtitle': 'Otherwise called the Second Book of the Kings', 'book_short_title': '2 Sam.', 'volume_lds_url': 'ot'
    },
    '1-kgs': {
        'book_id': 11, 'book_title': '1 Kings', 'book_long_title': 'The First Book of the Kings',
        'book_subtitle': 'Commonly called the Third Book of the Kings', 'book_short_title': '1 Kgs.', 'volume_lds_url': 'ot'
    },
    '2-kgs': {
        'book_id': 12, 'book_title': '2 Kings', 'book_long_title': 'The Second Book of the King',
        'book_subtitle': 'Commonly called the Fourth Book of the Kings', 'book_short_title': '2 Kgs.', 'volume_lds_url': 'ot'
    },
    '1-chr': {
        'book_id': 13, 'book_title': '1 Chronicles', 'book_long_title': 'The First Book of the Chronicles',
        'book_subtitle': '', 'book_short_title': '1 Chr.', 'volume_lds_url': 'ot'
    },
    '2-chr': {
        'book_id': 14, 'book_title': '2 Chronicles', 'book_long_title': 'The Second Book of the Chronicles',
        'book_subtitle': '', 'book_short_title': '2 Chr.', 'volume_lds_url': 'ot'
    },
    'ezra': {
        'book_id': 15, 'book_title': 'Ezra', 'book_long_title': 'Ezra',
        'book_subtitle': '', 'book_short_title': 'Ezra', 'volume_lds_url': 'ot'
    },
    'neh': {
        'book_id': 16, 'book_title': 'Nehemiah', 'book_long_title': 'The Book of Nehemiah',
        'book_subtitle': '', 'book_short_title': 'Neh.', 'volume_lds_url': 'ot'
    },
    'esth': {
        'book_id': 17, 'book_title': 'Esther', 'book_long_title': 'The Book of Esther',
        'book_subtitle': '', 'book_short_title': 'Esth.', 'volume_lds_url': 'ot'
    },
    'job': {
        'book_id': 18, 'book_title': 'Job', 'book_long_title': 'The Book of Job',
        'book_subtitle': '', 'book_short_title': 'Job', 'volume_lds_url': 'ot'
    },
    'ps': {
        'book_id': 19, 'book_title': 'Psalms', 'book_long_title': 'The Book of Psalms',
        'book_subtitle': '', 'book_short_title': 'Ps.', 'volume_lds_url': 'ot'
    },
    'prov': {
        'book_id': 20, 'book_title': 'Proverbs', 'book_long_title': 'The Proverbs',
        'book_subtitle': '', 'book_short_title': 'Prov.', 'volume_lds_url': 'ot'
    },
    'eccl': {
        'book_id': 21, 'book_title': 'Ecclesiastes', 'book_long_title': 'Ecclesiastes or, The Preacher',
        'book_subtitle': '', 'book_short_title': 'Eccl.', 'volume_lds_url': 'ot'
    },
    'song': {
        'book_id': 22, 'book_title': 'Song of Solomon', 'book_long_title': 'The Song of Solomon',
        'book_subtitle': '', 'book_short_title': 'Song.', 'volume_lds_url': 'ot'
    },
    'isa': {
        'book_id': 23, 'book_title': 'Isaiah', 'book_long_title': 'The Book of the Prophet Isaiah',
        'book_subtitle': '', 'book_short_title': 'Isa.', 'volume_lds_url': 'ot'
    },
    'jer': {
        'book_id': 24, 'book_title': 'Jeremiah', 'book_long_title': 'The Book of the Prophet Jeremiah',
        'book_subtitle': '', 'book_short_title': 'Jer.', 'volume_lds_url': 'ot'
    },
    'lam': {
        'book_id': 25, 'book_title': 'Lamentations', 'book_long_title': 'The Lamentations of Jeremiah',
        'book_subtitle': '', 'book_short_title': 'Lam.', 'volume_lds_url': 'ot'
    },
    'ezek': {
        'book_id': 26, 'book_title': 'Ezekiel', 'book_long_title': 'The Book of the Prophet Ezekiel',
        'book_subtitle': '', 'book_short_title': 'Ezek.', 'volume_lds_url': 'ot'
    },
    'dan': {
        'book_id': 27, 'book_title': 'Daniel', 'book_long_title': 'The Book of Daniel',
        'book_subtitle': '', 'book_short_title': 'Dan.', 'volume_lds_url': 'ot'
    },
    'hosea': {
        'book_id': 28, 'book_title': 'Hosea', 'book_long_title': 'Hosea',
        'book_subtitle': '', 'book_short_title': 'Hosea', 'volume_lds_url': 'ot'
    },
    'joel': {
        'book_id': 29, 'book_title': 'Joel', 'book_long_title': 'Joel',
        'book_subtitle': '', 'book_short_title': 'Joel', 'volume_lds_url': 'ot'
    },
    'amos': {
        'book_id': 30, 'book_title': 'Amos', 'book_long_title': 'Amos',
        'book_subtitle': '', 'book_short_title': 'Amos', 'volume_lds_url': 'ot'
    },
    'obad': {
        'book_id': 31, 'book_title': 'Obadiah', 'book_long_title': 'Obadiah',
        'book_subtitle': '', 'book_short_title': 'Obad.', 'volume_lds_url': 'ot'
    },
    'jonah': {
        'book_id': 32, 'book_title': 'Jonah', 'book_long_title': 'Jonah',
        'book_subtitle': '', 'book_short_title': 'Jonah', 'volume_lds_url': 'ot'
    },
    'micah': {
        'book_id': 33, 'book_title': 'Micah', 'book_long_title': 'Micah',
        'book_subtitle': '', 'book_short_title': 'Micah', 'volume_lds_url': 'ot'
    },
    'nahum': {
        'book_id': 34, 'book_title': 'Nahum', 'book_long_title': 'Nahum',
        'book_subtitle': '', 'book_short_title': 'Nahum', 'volume_lds_url': 'ot'
    },
    'hab': {
        'book_id': 35, 'book_title': 'Habakkuk', 'book_long_title': 'Habakkuk',
        'book_subtitle': '', 'book_short_title': 'Hab.', 'volume_lds_url': 'ot'
    },
    'zeph': {
        'book_id': 36, 'book_title': 'Zephaniah', 'book_long_title': 'Zephaniah',
        'book_subtitle': '', 'book_short_title': 'Zeph.', 'volume_lds_url': 'ot'
    },
    'hag': {
        'book_id': 37, 'book_title': 'Haggai', 'book_long_title': 'Haggai',
        'book_subtitle': '', 'book_short_title': 'Hag.', 'volume_lds_url': 'ot'
    },
    'zech': {
        'book_id': 38, 'book_title': 'Zechariah', 'book_long_title': 'Zechariah',
        'book_subtitle': '', 'book_short_title': 'Zech.', 'volume_lds_url': 'ot'
    },
    'mal': {
        'book_id': 39, 'book_title': 'Malachi', 'book_long_title': 'Malachi',
        'book_subtitle': '', 'book_short_title': 'Mal.', 'volume_lds_url': 'ot'
    },
    'matt': {
        'book_id': 40, 'book_title': 'Matthew', 'book_long_title': 'The Gospel According to St Matthew',
        'book_subtitle': '', 'book_short_title': 'Matt.', 'volume_lds_url': 'nt'
    },
    'mark': {
        'book_id': 41, 'book_title': 'Mark', 'book_long_title': 'The Gospel According to St Mark',
        'book_subtitle': '', 'book_short_title': 'Mark', 'volume_lds_url': 'nt'
    },
    'luke': {
        'book_id': 42, 'book_title': 'Luke', 'book_long_title': 'The Gospel According to St Luke',
        'book_subtitle': '', 'book_short_title': 'Luke', 'volume_lds_url': 'nt'
    },
    'john': {
        'book_id': 43, 'book_title': 'John', 'book_long_title': 'The Gospel According to St John',
        'book_subtitle': '', 'book_short_title': 'John', 'volume_lds_url': 'nt'
    },
    'acts': {
        'book_id': 44, 'book_title': 'Acts', 'book_long_title': 'The Acts of the Apostles',
        'book_subtitle': '', 'book_short_title': 'Acts', 'volume_lds_url': 'nt'
    },
    'rom': {
        'book_id': 45, 'book_title': 'Romans', 'book_long_title': 'The Epistle of Paul the Apostle to the Romans',
        'book_subtitle': '', 'book_short_title': 'Rom.', 'volume_lds_url': 'nt'
    },
    '1-cor': {
        'book_id': 46, 'book_title': '1 Corinthians',
        'book_long_title': 'The First Epistle of Paul the Apostle to the Corinthians',
        'book_subtitle': '', 'book_short_title': '1 Cor.', 'volume_lds_url': 'nt'
    },
    '2-cor': {
        'book_id': 47, 'book_title': '2 Corinthians',
        'book_long_title': 'The Second Epistle of Paul the Apostle to the Corinthians',
        'book_subtitle': '', 'book_short_title': '2 Cor.', 'volume_lds_url': 'nt'
    },
    'gal': {
        'book_id': 48, 'book_title': 'Galatians', 'book_long_title': 'The Epistle of Paul the Apostle to the Galatians',
        'book_subtitle': '', 'book_short_title': 'Gal.', 'volume_lds_url': 'nt'
    },
    'eph': {
        'book_id': 49, 'book_title': 'Ephesians', 'book_long_title': 'The Epistle of Paul the Apostle to the Ephesians',
        'book_subtitle': '', 'book_short_title': 'Eph.', 'volume_lds_url': 'nt'
    },
    'philip': {
        'book_id': 50, 'book_title': 'Philippians',
        'book_long_title': 'The Epistle of Paul the Apostle to the Philippians',
        'book_subtitle': '', 'book_short_title': 'Philip.', 'volume_lds_url': 'nt'
    },
    'col': {
        'book_id': 51, 'book_title': 'Colossians',
        'book_long_title': 'The Epistle of Paul the Apostle to the Colossians',
        'book_subtitle': '', 'book_short_title': 'Col.', 'volume_lds_url': 'nt'
    },
    '1-thes': {
        'book_id': 52, 'book_title': '1 Thessalonians',
        'book_long_title': 'The First Epistle of Paul the Apostle to the Thessalonians',
        'book_subtitle': '', 'book_short_title': '1 Thes.', 'volume_lds_url': 'nt'
    },
    '2-thes': {
        'book_id': 53, 'book_title': '2 Thessalonians',
        'book_long_title': 'The Second Epistle of Paul the Apostle to the Thessalonians',
        'book_subtitle': '', 'book_short_title': '2 Thes.', 'volume_lds_url': 'nt'
    },
    '1-tim': {
        'book_id': 54, 'book_title': '1 Timothy',
        'book_long_title': 'The First Epistle of Paul the Apostle to Timothy',
        'book_subtitle': '', 'book_short_title': '1 Tim.', 'volume_lds_url': 'nt'
    },
    '2-tim': {
        'book_id': 55, 'book_title': '2 Timothy',
        'book_long_title': 'The Second Epistle of Paul the Apostle to Timothy',
        'book_subtitle': '', 'book_short_title': '2 Tim.', 'volume_lds_url': 'nt'
    },
    'titus': {
        'book_id': 56, 'book_title': 'Titus', 'book_long_title': 'The Epistle of Paul to Titus',
        'book_subtitle': '', 'book_short_title': 'Titus', 'volume_lds_url': 'nt'
    },
    'philem': {
        'book_id': 57, 'book_title': 'Philemon', 'book_long_title': 'The Epistle of Paul to Philemon',
        'book_subtitle': '', 'book_short_title': 'Philem.', 'volume_lds_url': 'nt'
    },
    'heb': {
        'book_id': 58, 'book_title': 'Hebrews', 'book_long_title': 'The Epistle of Paul to the Hebrews',
        'book_subtitle': '', 'book_short_title': 'Heb.', 'volume_lds_url': 'nt'
    },
    'james': {
        'book_id': 59, 'book_title': 'James', 'book_long_title': 'The General Epistle of James',
        'book_subtitle': '', 'book_short_title': 'James', 'volume_lds_url': 'nt'
    },
    '1-pet': {
        'book_id': 60, 'book_title': '1 Peter', 'book_long_title': 'The First Epistle General of Peter',
        'book_subtitle': '', 'book_short_title': '1 Pet.', 'volume_lds_url': 'nt'
    },
    '2-pet': {
        'book_id': 61, 'book_title': '2 Peter', 'book_long_title': 'The Second Epistle General of Peter',
        'book_subtitle': '', 'book_short_title': '2 Pet.', 'volume_lds_url': 'nt'
    },
    '1-jn': {
        'book_id': 62, 'book_title': '1 John', 'book_long_title': 'The First Epistle General of John',
        'book_subtitle': '', 'book_short_title': '1 Jn.', 'volume_lds_url': 'nt'
    },
    '2-jn': {
        'book_id': 63, 'book_title': '2 John', 'book_long_title': 'The Second Epistle of John',
        'book_subtitle': '', 'book_short_title': '2 Jn.', 'volume_lds_url': 'nt'
    },
    '3-jn': {
        'book_id': 64, 'book_title': '3 John', 'book_long_title': 'The Third Epistle of John',
        'book_subtitle': '', 'book_short_title': '3 Jn.', 'volume_lds_url': 'nt'
    },
    'jude': {
        'book_id': 65, 'book_title': 'Jude', 'book_long_title': 'The General Epistle of Jude',
        'book_subtitle': '', 'book_short_title': 'Jude', 'volume_lds_url': 'nt'
    },
    'rev': {
        'book_id': 66, 'book_title': 'Revelation', 'book_long_title': 'The Revelation of St John the Divine',
        'book_subtitle': '', 'book_short_title': 'Rev.', 'volume_lds_url': 'nt'
    },
    '1-ne': {
        'book_id': 67, 'book_title': '1 Nephi', 'book_long_title': 'The First Book of Nephi',
        'book_subtitle': 'His Reign and Ministry', 'book_short_title': '1 Ne.', 'volume_lds_url': 'bofm'
    },
    '2-ne': {
        'book_id': 68, 'book_title': '2 Nephi', 'book_long_title': 'The Second Book of Nephi',
        'book_subtitle': '', 'book_short_title': '2 Ne.', 'volume_lds_url': 'bofm'
    },
    'jacob': {
        'book_id': 69, 'book_title': 'Jacob', 'book_long_title': 'The Book of Jacob',
        'book_subtitle': 'The Brother of Nephi', 'book_short_title': 'Jacob', 'volume_lds_url': 'bofm'
    },
    'enos': {
        'book_id': 70, 'book_title': 'Enos', 'book_long_title': 'The Book of Enos',
        'book_subtitle': '', 'book_short_title': 'Enos', 'volume_lds_url': 'bofm'
    },
    'jarom': {
        'book_id': 71, 'book_title': 'Jarom', 'book_long_title': 'The Book of Jarom',
        'book_subtitle': '', 'book_short_title': 'Jarom', 'volume_lds_url': 'bofm'
    },
    'omni': {
        'book_id': 72, 'book_title': 'Omni', 'book_long_title': 'The Book of Omni',
        'book_subtitle': '', 'book_short_title': 'Omni', 'volume_lds_url': 'bofm'
    },
    'w-of-m': {
        'book_id': 73, 'book_title': 'Words of Mormon', 'book_long_title': 'Words of Mormon',
        'book_subtitle': '', 'book_short_title': 'W of M', 'volume_lds_url': 'bofm'
    },
    'mosiah': {
        'book_id': 74, 'book_title': 'Mosiah', 'book_long_title': 'The Book of Mosiah',
        'book_subtitle': '', 'book_short_title': 'Mosiah', 'volume_lds_url': 'bofm'
    },
    'alma': {
        'book_id': 75, 'book_title': 'Alma', 'book_long_title': 'The Book of Alma',
        'book_subtitle': 'The Son of Alma', 'book_short_title': 'Alma', 'volume_lds_url': 'bofm'
    },
    'hel': {
        'book_id': 76, 'book_title': 'Helaman', 'book_long_title': 'The Book of Helaman',
        'book_subtitle': '', 'book_short_title': 'Hel.', 'volume_lds_url': 'bofm'
    },
    '3-ne': {
        'book_id': 77, 'book_title': '3 Nephi', 'book_long_title': 'The Third Book of Nephi',
        'book_subtitle': 'The Book of Nephi, the Son of Nephi, who was the Son of Helaman',
        'book_short_title': '3 Ne.', 'volume_lds_url': 'bofm'
    },
    '4-ne': {
        'book_id': 78, 'book_title': '4 Nephi', 'book_long_title': 'The Fourth Book of Nephi',
        'book_subtitle': 'The Book of Nephi, who is the son of Nephi, one of the disciples of Jesus Christ',
        'book_short_title': '4 Ne.', 'volume_lds_url': 'bofm'
    },
    'morm': {
        'book_id': 79, 'book_title': 'Mormon', 'book_long_title': 'The Book of Mormon',
        'book_subtitle': '', 'book_short_title': 'Morm.', 'volume_lds_url': 'bofm'
    },
    'ether': {
        'book_id': 80, 'book_title': 'Ether', 'book_long_title': 'The Book of Ether',
        'book_subtitle': 'The record of the Jaredites, taken from the twenty-four plates found by the people of Limhi in the days of King Mosiah.',
        'book_short_title': 'Ether', 'volume_lds_url': 'bofm'
    },
    'moro': {
        'book_id': 81, 'book_title': 'Moroni', 'book_long_title': 'The Book of Moroni',
        'book_subtitle': '', 'book_short_title': 'Moro.', 'volume_lds_url': 'bofm'
    },
    'dc': {
        'book_id': 82, 'book_title': 'Doctrine and Covenants', 'book_long_title': 'The Doctrine and Covenants',
        'book_subtitle': 'of the Church of Jesus Christ of Latter-day Saints',
        'book_short_title': 'D&C', 'volume_lds_url': 'dc-testament'
    },
    'moses': {
        'book_id': 83, 'book_title': 'Moses', 'book_long_title': 'Selections from the Book of Moses',
        'book_subtitle': '', 'book_short_title': 'Moses', 'volume_lds_url': 'pgp'
    },
    'abr': {
        'book_id': 84, 'book_title': 'Abraham', 'book_long_title': 'The Book of Abraham',
        'book_subtitle': 'Translated from the papyrus, by Joseph Smith', 'book_short_title': 'Abr.', 'volume_lds_url': 'pgp'
    },
    'js-m': {
        'book_id': 85, 'book_title': 'Joseph Smith--Matthew', 'book_long_title': 'Joseph Smith--Matthew',
        'book_subtitle': '', 'book_short_title': 'JS-M', 'volume_lds_url': 'pgp'
    },
    'js-h': {
        'book_id': 86, 'book_title': 'Joseph Smith--History', 'book_long_title': 'Joseph Smith--History',
        'book_subtitle': 'Extracts from The History of Joseph Smith, the Prophet', 'book_short_title': 'JS-H', 'volume_lds_url': 'pgp'
    },
    'a-of-f': {
        'book_id': 87, 'book_title': 'Articles of Faith', 'book_long_title': 'The Articles of Faith',
        'book_subtitle': 'Of The Church of Jesus Christ of Latter-day Saints',
        'book_short_title': 'A of F', 'volume_lds_url': 'pgp'
    }
};