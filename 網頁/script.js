// 台灣在地製造商示範資料庫
const MAKERS = [
    {
        id: "m1",
        name: "好日子印刷與包裝所",
        region: "北部",
        city: "新北市中和區",
        origin: "100% 台灣製造（新北自有廠房）",
        category: "包裝製作",
        tags: ["紙盒", "貼紙", "明信片", "彩盒印刷"],
        smallMoq: true,
        canSample: true,
        moq: "50 個起印",
        leadTime: "7–14 個工作天",
        contact: "service@goodday-print.example",
        image: "https://down-tw.img.susercontent.com/file/tw-11134211-7rasb-m1p8o85uohe344",
        desc: "專注於文創品牌包裝、客製化手工盒、燙金明信片與防水貼紙，歡迎設計系學生畢業製作小量印製。"
    },
    {
        id: "m2",
        name: "大稻埕布藝加工坊",
        region: "北部",
        city: "台北市大同區",
        origin: "台灣車縫與絹印加工",
        category: "服飾布料",
        tags: ["帆布袋", "棉布袋", "T恤", "刺繡"],
        smallMoq: true,
        canSample: true,
        moq: "20 件起",
        leadTime: "10–18 個工作天",
        contact: "craft@dadaocheng-bag.example",
        image: "https://www.mit-machining.com/store_image/sixgu3/H176552017438.jpg",
        desc: "提供重磅帆布袋、環保提袋、團體服飾網版印刷與電腦刺繡服務，可協助打樣確認布料手感。"
    },
    {
        id: "m3",
        name: "鶯歌土器手作窯廠",
        region: "北部",
        city: "新北市鶯歌區",
        origin: "100% 台灣鶯歌燒製",
        category: "陶瓷製品",
        tags: ["馬克杯", "餐盤", "陶瓷擺飾", "窯燒"],
        smallMoq: true,
        canSample: true,
        moq: "30 件起",
        leadTime: "21–30 個工作天",
        contact: "kiln@yingge-clay.example",
        image: "https://cdn02.pinkoi.com/product/XfViLRKc/5/640x530.jpg",
        desc: "三代傳承鶯歌陶瓷工作室，承接文創杯具、聯名餐盤開發與釉色客製化打樣。"
    },
    {
        id: "m4",
        name: "豐原木工雕刻工廠",
        region: "中部",
        city: "台中市豐原區",
        origin: "台灣台中加工製造",
        category: "木製商品",
        tags: ["木牌", "CNC雕刻", "文具", "雷射切割"],
        smallMoq: false,
        canSample: true,
        moq: "100 件起（可單件打樣）",
        leadTime: "14–21 個工作天",
        contact: "wood@fengyuan-maker.example",
        image: "http://furnituredesign.tw/wp-content/uploads/2018/07/15027809_1273829806000372_3736244292521776775_n.jpg",
        desc: "配備大型 CNC 木工雕刻機與雷射切割設備，專營招牌木牌、原木文具、展示架與家具配件。"
    },
    {
        id: "m5",
        name: "府城紙藝文創印刷",
        region: "南部",
        city: "台南市安平區",
        origin: "100% 台灣台南印製",
        category: "紙製品",
        tags: ["筆記本", "貼紙", "明信片", "酷卡"],
        smallMoq: true,
        canSample: true,
        moq: "30 本起",
        leadTime: "7–10 個工作天",
        contact: "paper@tainan-print.example",
        image: "https://content.printwork.com.tw/wp-content/uploads/2026/04/page_0004-1024x572.jpg",
        desc: "提供獨立出版刊物、線裝筆記本、特色美術紙明信片與刀模貼紙少量印刷。"
    },
    {
        id: "m6",
        name: "港都金屬與壓克力工坊",
        region: "南部",
        city: "高雄市三民區",
        origin: "台灣高雄在地加工",
        category: "金屬製品",
        tags: ["徽章", "鑰匙圈", "壓克力", "立牌"],
        smallMoq: true,
        canSample: false,
        moq: "50 個起",
        leadTime: "14 個工作天",
        contact: "metal@kaohsiung-craft.example",
        image: "https://www.kindomliving.com.tw/wp-content/uploads/2024/12/kindomliving20241217-02.jpg",
        desc: "整合烤漆金屬徽章、吊飾與雙面壓克力立牌製作，適合插畫創作者與展覽周邊開發。"
    }
];

let state = {
    keyword: "",
    category: "全部",
    region: "全部",
    smallMoqOnly: false,
    sampleOnly: false,
    favorites: []
};

// 初始化
document.addEventListener("DOMContentLoaded", () => {
    bindEvents();
    initMapPins();
    renderMakers();
    renderMapPanel();
    renderFavorites();
});

function bindEvents() {
    const searchForm = document.getElementById("hero-search-form");
    const searchInput = document.getElementById("search-input");
    searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        state.keyword = searchInput.value.trim();
        renderMakers();
        document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll(".tag-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            searchInput.value = btn.dataset.keyword;
            state.keyword = btn.dataset.keyword;
            state.category = "全部";
            updateActiveButton(".cat-card", "category", "全部");
            renderMakers();
            document.getElementById("explore").scrollIntoView({ behavior: "smooth" });
        });
    });

    document.querySelectorAll(".cat-card").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.category = btn.dataset.category;
            updateActiveButton(".cat-card", "category", state.category);
            renderMakers();
        });
    });

    document.querySelectorAll(".region-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
            state.region = btn.dataset.region;
            updateActiveButton(".region-btn", "region", state.region);
            renderMakers();
            renderMapPanel();
        });
    });

    document.getElementById("filter-small-moq").addEventListener("change", (e) => {
        state.smallMoqOnly = e.target.checked;
        renderMakers();
    });
    document.getElementById("filter-sample").addEventListener("change", (e) => {
        state.sampleOnly = e.target.checked;
        renderMakers();
    });

    document.getElementById("reset-filters").addEventListener("click", () => {
        state.keyword = "";
        state.category = "全部";
        state.region = "全部";
        state.smallMoqOnly = false;
        state.sampleOnly = false;
        searchInput.value = "";
        document.getElementById("filter-small-moq").checked = false;
        document.getElementById("filter-sample").checked = false;
        updateActiveButton(".cat-card", "category", "全部");
        updateActiveButton(".region-btn", "region", "全部");
        renderMakers();
        renderMapPanel();
    });

    document.getElementById("modal-close").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", closeModal);

    document.getElementById("join-form").addEventListener("submit", (e) => {
        e.preventDefault();
        document.getElementById("join-msg").textContent = "★ 感謝申請！我們已收到您的廠商資料，將由專人進行審核聯繫。";
        e.target.reset();
    });
}

function initMapPins() {
    document.querySelectorAll(".map-pin").forEach((pin) => {
        pin.addEventListener("click", () => {
            const region = pin.dataset.region;
            state.region = region;
            updateActiveButton(".region-btn", "region", region);
            renderMakers();
            renderMapPanel();
        });
    });
}

function renderMapPanel() {
    const title = document.getElementById("map-panel-title");
    const listEl = document.getElementById("map-maker-links");
    if (!title || !listEl) return;

    document.querySelectorAll(".map-pin").forEach((pin) => {
        pin.classList.toggle("active", pin.dataset.region === state.region);
        const count = MAKERS.filter((m) => m.region === pin.dataset.region).length;
        const numText = pin.querySelector(".pin-num");
        if (numText) numText.textContent = count;
    });

    title.textContent = state.region === "全部"
        ? "全台廠商直達連結"
        : `${state.region}地區｜廠商直達連結`;

    const matched = state.region === "全部"
        ? MAKERS
        : MAKERS.filter((m) => m.region === state.region);

    if (!matched.length) {
        listEl.innerHTML = `<li class="map-link-item">目前此區域尚無登錄廠商，歡迎透過「廠商進駐」免費申請！</li>`;
        return;
    }

    listEl.innerHTML = matched.map((m) => `
        <li class="map-link-item">
            <div>
                <a href="javascript:void(0)" onclick="openModal('${m.id}')">▶ ${m.name}</a>
                <div class="map-link-meta">[${m.region}] ${m.city}｜${m.category}</div>
            </div>
            <button type="button" class="btn-secondary" style="padding:6px 10px; font-size:0.82rem;" onclick="openModal('${m.id}')">進入</button>
        </li>
    `).join("");
}

function updateActiveButton(selector, dataKey, value) {
    document.querySelectorAll(selector).forEach((el) => {
        el.classList.toggle("active", el.dataset[dataKey] === value);
    });
}

function getFilteredMakers() {
    return MAKERS.filter((m) => {
        const matchCat = state.category === "全部" || m.category === state.category;
        const matchReg = state.region === "全部" || m.region === state.region;
        const matchMoq = !state.smallMoqOnly || m.smallMoq;
        const matchSample = !state.sampleOnly || m.canSample;
        const kw = state.keyword.toLowerCase();
        const matchKw = !kw ||
            m.name.toLowerCase().includes(kw) ||
            m.category.toLowerCase().includes(kw) ||
            m.city.toLowerCase().includes(kw) ||
            m.desc.toLowerCase().includes(kw) ||
            m.tags.some((t) => t.toLowerCase().includes(kw));
        return matchCat && matchReg && matchMoq && matchSample && matchKw;
    });
}

function renderMakers() {
    const grid = document.getElementById("maker-grid");
    const list = getFilteredMakers();
    document.getElementById("result-count").textContent = list.length;

    if (!list.length) {
        grid.innerHTML = `<div class="favorites-empty">找不到符合條件的廠商，試試看「重設條件」或換個關鍵字！</div>`;
        return;
    }

    grid.innerHTML = list.map((m) => {
        const isFav = state.favorites.includes(m.id);
        return `
            <article class="maker-card">
                <img src="${m.image}" alt="${m.name}" loading="lazy">
                <div class="maker-body">
                    <div class="maker-meta">
                        <span>[${m.region}] ${m.city}</span>
                        <span>${m.category}</span>
                    </div>
                    <h3>${m.name}</h3>
                    <p style="margin:0; font-size:0.9rem; color:#524d43;">MOQ：${m.moq} ${m.canSample ? "｜可打樣" : ""}</p>
                    <div class="maker-tags">
                        ${m.tags.map((t) => `<span class="maker-tag">${t}</span>`).join("")}
                    </div>
                    <div class="maker-actions">
                        <button type="button" class="btn-detail" onclick="openModal('${m.id}')">查看詳情</button>
                        <button type="button" class="btn-fav ${isFav ? "saved" : ""}" onclick="toggleFavorite('${m.id}')">
                            ${isFav ? "★ 已收藏" : "☆ 收藏"}
                        </button>
                    </div>
                </div>
            </article>
        `;
    }).join("");
}

function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
        state.favorites = state.favorites.filter((fid) => fid !== id);
    } else {
        state.favorites.push(id);
    }
    document.getElementById("fav-count").textContent = state.favorites.length;
    renderMakers();
    renderFavorites();
}

function renderFavorites() {
    const container = document.getElementById("favorites-container");
    const favMakers = MAKERS.filter((m) => state.favorites.includes(m.id));
    if (!favMakers.length) {
        container.className = "favorites-empty";
        container.innerHTML = "目前尚未收藏任何廠商，點擊廠商卡片上的「☆ 收藏」即可加入！";
        return;
    }
    container.className = "maker-grid";
    container.innerHTML = favMakers.map((m) => `
        <article class="maker-card">
            <div class="maker-body">
                <div class="maker-meta">
                    <span>${m.city}</span>
                    <span>${m.category}</span>
                </div>
                <h3>${m.name}</h3>
                <p style="margin:4px 0 12px; font-size:0.88rem;">MOQ：${m.moq}｜交期：${m.leadTime}</p>
                <div class="maker-actions">
                    <button type="button" class="btn-detail" onclick="openModal('${m.id}')">查看聯絡方式</button>
                    <button type="button" class="btn-fav saved" onclick="toggleFavorite('${m.id}')">移除</button>
                </div>
            </div>
        </article>
    `).join("");
}

function openModal(id) {
    const m = MAKERS.find((item) => item.id === id);
    if (!m) return;
    document.getElementById("modal-body").innerHTML = `
        <h2 id="modal-title" style="margin-top:0; border-bottom:3px dashed #1d1f21; padding-bottom:8px;">${m.name}</h2>
        <img src="${m.image}" alt="${m.name}" style="width:100%; max-height:240px; object-fit:cover; border:3px solid #1d1f21; margin-bottom:14px;">
        <p>${m.desc}</p>
        <ul style="padding-left:20px; line-height:1.9;">
            <li><strong>所在地區：</strong>${m.region}｜${m.city}</li>
            <li><strong>實際產地：</strong>${m.origin}</li>
            <li><strong>主要分類：</strong>${m.category}（${m.tags.join("、")}）</li>
            <li><strong>最低訂購量 (MOQ)：</strong>${m.moq}</li>
            <li><strong>是否提供打樣：</strong>${m.canSample ? "是，可預約打樣" : "洽詢廠商"}</li>
            <li><strong>預估交期：</strong>${m.leadTime}</li>
            <li><strong>聯絡信箱：</strong>${m.contact}</li>
        </ul>
    `;
    document.getElementById("maker-modal").classList.remove("hidden");
}

function closeModal() {
    document.getElementById("maker-modal").classList.add("hidden");
}