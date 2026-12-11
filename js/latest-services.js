/* DigitalMAFA Latest Services
   Pulls published entries from the same Supabase services table as admin/admin.js.
   Shows 10 cards initially; More Services reveals the next 10. */
(() => {
    const track = document.getElementById("dmLatestTrack");
    const moreButton = document.getElementById("dmLatestMore");
    const status = document.getElementById("dmLatestStatus");
    const pageSize = 10;
    let allServices = [];
    let visibleCount = 0;

    const escapeHTML = (value) => String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));

    function serviceCard(service) {
        const image = service.image || "images/hero.png";
        const name = escapeHTML(service.name || "Digital Service");
        const category = escapeHTML(service.category || "Service");
        const description = escapeHTML(service.description || "Explore this service from DigitalMAFA.");
        const price = service.price ? `<p class="dm-latest-price">${escapeHTML(service.price).replace(/^₹/, "₹")}</p>` : "";
        const detailUrl = `search.html?serviceId=${encodeURIComponent(service.id || "")}`;
        return `
          <article class="dm-latest-card">
            <img class="dm-latest-image" src="${escapeHTML(image)}" alt="${name}" loading="lazy"
                 onerror="this.onerror=null;this.src='images/hero.png';">
            <div class="dm-latest-card-body">
              <span class="dm-latest-category">${category}</span>
              <h3>${name}</h3>
              <p class="dm-latest-description">${description}</p>
              ${price}
              <a class="dm-latest-link" href="${detailUrl}">Explore More <span aria-hidden="true">→</span></a>
            </div>
          </article>`;
    }

    function showNextBatch() {
        const next = allServices.slice(visibleCount, visibleCount + pageSize);
        track.insertAdjacentHTML("beforeend", next.map(serviceCard).join(""));
        visibleCount += next.length;
        moreButton.hidden = visibleCount >= allServices.length;
        status.textContent = `${visibleCount} of ${allServices.length} services shown`;
    }

    document.getElementById("dmLatestPrev").addEventListener("click", () => {
        track.scrollBy({ left: -track.clientWidth * 0.8, behavior: "smooth" });
    });
    document.getElementById("dmLatestNext").addEventListener("click", () => {
        track.scrollBy({ left: track.clientWidth * 0.8, behavior: "smooth" });
    });
    moreButton.addEventListener("click", showNextBatch);

    async function loadLatestServices() {
        try {
            if (!window.supabaseClient) throw new Error("Supabase client not initialized");
            const { data, error } = await window.supabaseClient
                .from("services")
                .select("id,name,category,description,price,image,created_at,published")
                .eq("published", true)
                .order("created_at", { ascending: false });
            if (error) throw error;
            allServices = data || [];
            track.innerHTML = "";
            if (!allServices.length) {
                status.textContent = "New services will appear here as soon as they are published by admin.";
                moreButton.hidden = true;
                return;
            }
            status.textContent = "";
            showNextBatch();
        } catch (error) {
            console.error("Latest services could not load:", error);
            status.textContent = "Services are temporarily unavailable. Please visit Our Services.";
            moreButton.hidden = true;
        }
    }
    loadLatestServices();
})();