/*
  ====================================================================
  ملف البيانات - هنا بتضيف دروسك وملفاتك الجديدة
  ====================================================================

  إزاي تضيف فيديو جديد؟
  1) لو الفيديو على يوتيوب: انسخ رابط الفيديو وحطه في "youtube"
     مثال: youtube: "https://www.youtube.com/watch?v=XXXXXXXXXXX"

  2) لو عايز ترفع الفيديو نفسه على الموقع:
     - حط ملف الفيديو (mp4) جوه فولدر  assets/videos/
     - واكتب اسم الملف في "file"
     مثال: file: "assets/videos/lesson1.mp4"

  ما تحطش الاتنين مع بعض، اختار واحد بس لكل درس.

  إزاي تضيف ملف/مذكرة جديدة؟
  روح لقايمة "files" تحت، وضيف عنصر جديد فيها بنفس الشكل،
  وحط الملف نفسه (PDF مثلا) جوه فولدر assets/files/
*/

const COURSE_UNITS = [
  {
    title: "الخلية ووحدة الحياة",
    description: "تركيب الخلية، الفرق بين الخلية النباتية والحيوانية، والعضيات ووظائفها.",
    lessons: [
      {
        title: "مقدمة في الخلية ومكوناتها",
        duration: "18 دقيقة",
        youtube: "https://www.youtube.com/watch?v=URUJD5NEXC8",
        file: null
      },
      {
        title: "الخلية النباتية مقابل الحيوانية",
        duration: "14 دقيقة",
        youtube: "https://www.youtube.com/watch?v=8IlzKri08kk",
        file: null
      },
      {
        title: "الانقسام الخلوي",
        duration: "21 دقيقة",
        youtube: null,
        file: "assets/videos/lesson-mitosis.mp4"
      }
    ]
  },
  {
    title: "الوراثة والجينات",
    description: "قوانين مندل، الصفات الوراثية، وتركيب الحمض النووي DNA.",
    lessons: [
      {
        title: "قوانين مندل للوراثة",
        duration: "20 دقيقة",
        youtube: "https://www.youtube.com/watch?v=Mehz7tCxjSE",
        file: null
      },
      {
        title: "تركيب الـ DNA ووظيفته",
        duration: "16 دقيقة",
        youtube: null,
        file: "assets/videos/lesson-dna.mp4"
      }
    ]
  },
  {
    title: "أجهزة جسم الإنسان",
    description: "الجهاز الدوري، الجهاز التنفسي، والجهاز الهضمي وطريقة عملهم.",
    lessons: [
      {
        title: "الجهاز الدوري وضغط الدم",
        duration: "23 دقيقة",
        youtube: "https://www.youtube.com/watch?v=6dxSypR-w4o",
        file: null
      },
      {
        title: "الجهاز التنفسي وتبادل الغازات",
        duration: "17 دقيقة",
        youtube: "https://www.youtube.com/watch?v=Wtvvsr16NUw",
        file: null
      }
    ]
  },
  {
    title: "البيئة والنظام البيئي",
    description: "السلاسل الغذائية، التوازن البيئي، وأثر الإنسان على البيئة.",
    lessons: [
      {
        title: "السلاسل والشبكات الغذائية",
        duration: "15 دقيقة",
        youtube: "https://www.youtube.com/watch?v=xzZzZbXQz2A",
        file: null
      }
    ]
  }
];

const COURSE_FILES = [
  {
    title: "مذكرة الوحدة الأولى - الخلية",
    meta: "PDF · 2.4 ميجا",
    href: "assets/files/unit1-cell-notes.pdf"
  },
  {
    title: "ملخص قوانين مندل",
    meta: "PDF · 900 كيلو",
    href: "assets/files/mendel-summary.pdf"
  },
  {
    title: "أوراق عمل - أجهزة جسم الإنسان",
    meta: "PDF · 1.8 ميجا",
    href: "assets/files/human-systems-worksheet.pdf"
  },
  {
    title: "بنك أسئلة مراجعة نهائية",
    meta: "PDF · 3.1 ميجا",
    href: "assets/files/final-review-bank.pdf"
  }
];
