// Get elements
const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-button");
const categorySelect = document.getElementById("category-select");
const newsContainer = document.getElementById("news-container");

// ตัวอย่างข่าวเก็บเอง
const newsData = [
  {
    "title": "สรุปเปิดตัว iPhone 17 ล่าสุด ราคา iPhone 17, iPhone Air และ iPhone 17 Pro และวันเปิดจอง",
    "description": "เตรียมเปิดจองในไทย 12 ก.ย.นี้",
    "image": "images/17.webp",
    "category": "technology",
    "url": "https://www.thairath.co.th/lifestyle/tech/2881844"
  },
  {
    "title": "“เติ้น” ทัศนพล ผงาดแชมป์สนามปิดฤดูกาล! พา Campos Racing คว้าแชมป์โลกทีม F3 2025",
    "description": "คว้าแชมป์โลกทีม F3 ครั้งแรกในประวัติศาสตร์",
    "image": "images/Formula 3.jpg",
    "category": "sports",
    "url": "https://www.thairath.co.th/sport/worldsport/motorsport/2881341"
  },
  {
    "title": "21 ก.ย.นี้ ดาวเสาร์ใกล้โลกที่สุดในรอบปี สว่างชัดตลอดทั้งคืน",
    "description": "ดาวเสาร์จะโคจรมาอยู่ในตำแหน่งใกล้โลกที่สุดในรอบปี ห่างจากโลกประมาณ 1,279 ล้านกิโลเมตร ส่งผลให้ดาวเสาร์ปรากฏสว่างมาก มองเห็นได้ด้วยตาเปล่า และสังเกตการณ์ได้ตลอดคืนจนถึงรุ่งเช้า",
    "image": "images/science 1.jpg",
    "category": "science",
    "url": "https://www.thaipbs.or.th/news/content/356459"
  },
  {
    "title": "อัปดีไหม? เจาะลึกทุกเรื่องใหม่ 'iOS 26' การอัปเดตครั้งใหญ่ของปี",
    "description": "Apple ได้ปล่อยอัปเดตระบบปฏิบัติการครั้งใหญ่ที่สุดในรอบหลายปีอย่าง iOS 26 สู่สายตาผู้ใช้ iPhone ทั่วโลก",
    "image": "images/technology.jpg",
    "category": "technology",
    "url": "https://www.bangkokbiznews.com/tech/gadget/1198951"
  },
  {
    "title": "เจน AI รูปคู่กอดหอมศิลปิน น่ารักหรือน่าขนลุก เมื่อไอดอลบางคนยังเป็นผู้เยาว์",
    "description": "ช่วงนี้มีเทรนด์ใหม่ที่ใช้ AI ทำรูปภาพคู่กับศิลปินไอดอลเกาหลีหรือดาราไทย โดยใช้เครื่องมือของ Gemini ที่เป็น AI แล้วป้อนคำสั่งหรือพรอมต์ (Prompt) ให้ได้รูปคู่ศิลปิน หรือที่เรียกว่า ‘ทูช็อต’ (2 Shot) สไตล์โพลารอยด์ในที่เป็นกระแสในตอนนี้",
    "image": "images/technology 1.jpg",
    "category": "technology",
    "url": "https://themomentum.co/ent-ai-generated-2shot/"
  },
  {
    "title": "ทำไมคนไทยชอบใช้ ChatGPT ดูดวง?",
    "description": "คนไทยกว่า 75% ใช้ AI เกี่ยวกับเรื่องชีวิตประจำวัน อย่าง วันนี้ใส่เสื้อสีอะไรดี ปรึกษาเรื่องความรัก หรือแม้แต่ดูดวง",
    "image": "images/technology 2.webp",
    "category": "technology",
    "url": "https://techmovement.co.th/news/content/936558"
  },
  {
    "title": "สุดยอด บาสเฟม ล้มคู่แชมป์โลก คว้าแชมป์แบดมินตันไชน่า มาสเตอร์ส รายการที่ 6 ของคู่นี้",
    "description": "วันที่ 21 กันยายน 2568 แบดมินตัน ไชน่า มาสเตอร์ส 2025 รายการระดับเวิลด์ทัวร์ ซูเปอร์ 750 ชิงเงินรางวัลรวม  1,250,000 ดอลลาร์สหรัฐ (40 ล้านบาท) ที่เมืองเซินเจิ้น สาธารณรัฐประชาชนจีน วันนี้เป็นการแข่งขันรอบชิงชนะเลิศ ",
    "image": "images/sports 1.jpg",
    "category": "sports",
    "url": "https://www.thairath.co.th/sport/worldsport/badminton/2884144"
  },
  {
    "title": "หวัง อี้ป๋อ คืนสนามแข่งรถ! UNO Racing ขึ้นโพเดี้ยม Am Class ใน China GT สนามเซี่ยงไฮ้",
    "description": "วันที่ 20 ก.ย. 68 หวัง อี้ป๋อ ดารานักแสดงหนุ่มชาวจีนสุดฮอต คัมแบ็กสู่วงการแข่งรถอีกครั้ง ด้วยการลงแข่งขันรายการ 2025 China GT Championship Final Season สนามเซี่ยงไฮ้ สนามสุดท้ายของฤดูกาล ระหว่างวันที่ 19-21 ก.ย. 68 เข้าร่วมทีม UNO Racing Team และจับคู่กับ David Pun (CEO Evisu)",
    "image": "images/sports 3.jpg",
    "category": "sports",
    "url": "https://www.thairath.co.th/sport/worldsport/motorsport/2884041"
  },
  {
    "title": "โปรแกรมฟอร์มูล่าวัน 2025 ลิ้งก์ดูสด เอฟวัน 2025 ถ่ายทอดสด F1 ผลเอฟวัน",
    "description": "โปรแกรมฟอร์มูล่าวัน 2025 ตารางถ่ายทอดสด ฟอร์มูล่าวัน 2025 ลิ้งก์ดูสด เอฟวัน 2025 สรุปผลฟอร์มูล่าวัน 2025 ผลเอฟวัน ดูสดฟอร์มูล่าวัน 2025 formula 1 2025 ดูสด F1 ถ่ายทอดสด F1 ทางช่อง beIN SPORTS",
    "image": "images/sports 4.webp",
    "category": "sports",
    "url": "https://sport.trueid.net/detail/4NQzjMO2JjP7"
  },
  {
    "title": "ทำไมเราถึงจำไม่ได้ว่าเคยเป็นทารก",
    "description": "วันที่เราเกิด ก้าวแรกของเรา และคำพูดแรกของเรา ล้วนเป็นช่วงเวลาสำคัญในชีวิต ทว่าเรากลับจำอะไรไม่ได้เลย ทำไมถึงเป็นเช่นนั้น",
    "image": "images/science 2.webp",
    "category": "science",
    "url": "https://www.bbc.com/thai/articles/c8rvye45zpjo"
  },
  {
    "title": "รู้จักปรากฏการณ์ โฟโตอิเล็กทริก การค้นพบที่ทำให้ไอน์สไตน์คว้ารางวัลโนเบล",
    "description": "วิศวกรผู้หนึ่งหยิบอุปกรณ์ยิงแสงแฟลชของกล้องถ่ายรูปขึ้นมา แล้วเล็งไปยังแผงวงจรของคอมพิวเตอร์ขนาดจิ๋วที่วางอยู่บนโต๊ะ ในเสี้ยววินาทีที่เขากดยิงแฟลช มีแสงไฟสว่างเจิดจ้าอาบทาไปทั่วห้องทดลอง ทุกคนที่เข้าสังเกตการณ์ต่างกะพริบตาครั้งหนึ่ง ก่อนจะเห็นเหมือนกันว่า คอมพิวเตอร์ขนาดจิ๋วบนโต๊ะนั้นพังเสียแล้ว",
    "image": "images/science 3.webp",
    "category": "science",
    "url": "https://www.bbc.com/thai/articles/crl50kn315go"
  },
  {
    "title": "นาซาพบร่องรอยสิ่งมีชีวิตบนดาวอังคาร ชัดเจนสุดเท่าที่เคยมีมา",
    "description": "นาซา ประกาศการค้นพบ จุดลายเสือดาว บนก้อนหิน Cheyava Falls ในปล่องภูเขาไฟ Jezero บนดาวอังคาร โดยยานสำรวจ Perseverance ทีมนักวิทย์ฯ เชื่ออาจเป็น ร่องรอยสิ่งมีชีวิตโบราณที่ชัดเจนที่สุด เท่าที่เคยพบมา รอนำตัวอย่างกลับมาวิเคราะห์บนโลกเพื่อยืนยันอีกครั้ง",
    "image": "images/science 4.jpg",
    "category": "science",
    "url": "https://www.thaipbs.or.th/news/content/356402"
  },
  {
    "title": "แพทย์เฉลยเรื่อง ข้าวเหนียว กินทุกวันดีไหม หรืออ้วนเสี่ยงโรค? เปิดชื่อคน 5 กลุ่มไม่ควรกิน!!",
    "description": "ข้าวเหนียวหรือ “ข้าวเหนียวหน้าต่างๆ” ถือเป็นเมนูยอดฮิตสำหรับมื้อเช้าของหลายคน เพราะสะดวก พกง่าย ไม่เลอะเทอะ และราคาย่อมเยา แต่การกินข้าวเหนียวเป็นประจำทุกเช้า ดีต่อสุขภาพจริงหรือ?",
    "image": "images/health 1.webp",
    "category": "health",
    "url": "https://www.sanook.com/news/9839538/"
  },
  {
    "title": "WHOOP ไม่ใช่แค่สายรัดข้อมือแต่คือสตาร์ทอัพผู้กุม Data สุขภาพล้ำค่ากำลังสร้างอำนาจที่เงินซื้อไม่ได้",
    "description": "ทำความรู้จัก WHOOP สายรัดข้อมืออัจฉริยะ นวัตกรรมเพื่อสุขภาพ ที่ออกแบบมาเพื่อให้คนมีชีวิตดีและยืนยาวขึ้น จากจุดเริ่มต้นที่ไม่ต้องการให้คนออกกำลังกายหนัก แต่อยากให้รู้ว่าควรออกแค่ไหน จนกลายเป็นผู้ที่กุมข้อมูลสุขภาพมหาศาลไว้ในมือ",
    "image": "images/health 2.jpg",
    "category": "health",
    "url": "https://www.thairath.co.th/money/tech_innovation/tech_companies/2882148"
  },
  {
    "title": "aespa ปลดปล่อยพลังแห่งความมั่นใจอันไร้ขีดจำกัด ในมินิอัลบั้มชุดที่ 6 Rich Man",
    "description": "aespa (เอสป้า) ปลดปล่อยพลังแห่งความมั่นใจอันไร้ขีดจำกัด ในมินิอัลบั้มชุดที่ 6 Rich Man (ริช แมน) ซึ่งประสบความสำเร็จสร้างสถิติมียอดสั่งซื้อล่วงหน้าทะลุ 1.11 ล้านชุด ",
    "image": "images/entertainment.webp",
    "category": "entertainment",
    "url": "https://www.thairath.co.th/entertain/music/2882205"
  },
  {
    "title": "แบงค์-พุฒิพงศ์ : ความชอบ ‘สวนสนุก’ สู่ “ดรีมเวิลด์” ที่โตแบบเป็นตัวเอง",
    "description": "หนึ่งในธุรกิจสวนสนุกที่เป็นขวัญใจ และ Top of Mind ของหลายคน จะเป็นที่ไหนไปไม่ได้นอกจาก “ดรีมเวิลด์ (Dream World)” ซึ่งเป็นหนึ่งในธุรกิจของตระกูล ‘กิติพราภรณ์’ ที่มีประสบการณ์ด้านธุรกิจบันเทิงมายาวนานหลายสิบปี",
    "image": "images/business 1.jpeg",
    "category": "business",
    "url": "https://www.prachachat.net/d-life/news-1831231"
  },
];

const categoryMap = {
  business: "ธุรกิจ",
  entertainment: "บันเทิง",
  health: "สุขภาพ",
  science: "วิทยาศาสตร์",
  sports: "กีฬา",
  technology: "เทคโนโลยี"
};


// ฟังก์ชันแสดงข่าว
const displayNews = (query, category) => {
  newsContainer.innerHTML = "";

  // กรองข่าวตามคำค้นและหมวดหมู่
  const filteredNews = newsData.filter(article => {
    const matchQuery = query ? article.title.includes(query) || article.description.includes(query) : true;
    const matchCategory = category !== "all" ? article.category.toLowerCase() === category.toLowerCase() : true;
    return matchQuery && matchCategory;
  });

  if (filteredNews.length === 0) {
    newsContainer.innerHTML = "<p>❌ ไม่พบข่าวที่ตรงกับคำค้น</p>";
    return;
  }

  filteredNews.forEach(article => {
    const articleDiv = document.createElement("div");
    articleDiv.className = "news-article";

    if (article.image) {
      const img = document.createElement("img");
      img.src = article.image;
      img.alt = article.title;
      articleDiv.appendChild(img);
    }

    const title = document.createElement("h3");
    title.textContent = article.title;
    articleDiv.appendChild(title);

    if (article.description) {
      const desc = document.createElement("p");
      desc.textContent = article.description;
      articleDiv.appendChild(desc);
    }

    const categoryTag = document.createElement("p");
    categoryTag.textContent = `หมวดหมู่: ${article.category}`;
    categoryTag.style.fontStyle = "italic";
    categoryTag.style.color = "#555";
    articleDiv.appendChild(categoryTag);

    const link = document.createElement("a");
    link.href = article.url;
    link.target = "_blank";
    link.textContent = "อ่านต่อ";
    articleDiv.appendChild(link);

    newsContainer.appendChild(articleDiv);
  });
};

// Event listeners
searchButton.addEventListener("click", () => {
  displayNews(searchInput.value, categorySelect.value);
});

categorySelect.addEventListener("change", () => {
  displayNews(searchInput.value, categorySelect.value);
});

searchInput.addEventListener("keypress", e => {
  if (e.key === "Enter") {
    displayNews(searchInput.value.trim());
  }
});

// โหลดข่าวทั้งหมดตอนหน้าเว็บเปิด
displayNews("", "all");
