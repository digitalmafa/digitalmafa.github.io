/* DigitalMAFA Service Details
   Reads one published service from the same Supabase services table as admin. */
(() => {
  const content = document.getElementById("serviceDetailContent");
  const serviceId = new URLSearchParams(window.location.search).get("id");

  // Escape database content before placing it into HTML.
  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>\"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;"
    }[char]));
  }

  async function loadServiceDetails() {
    if (!serviceId) {
      content.innerHTML = '<p class="detail-status">No service was selected. Please return to the homepage and choose a service.</p>';
      return;
    }

    try {
      const { data: service, error } = await window.supabaseClient
        .from("services")
        .select("id,name,category,description,price,image,published")
        .eq("id", serviceId)
        .eq("published", true)
        .maybeSingle();

      if (error) throw error;
      if (!service) {
        content.innerHTML = '<p class="detail-status">This service is unavailable or is no longer published.</p>';
        return;
      }

      const name = escapeHTML(service.name || "DigitalMAFA Service");
      const category = escapeHTML(service.category || "Service");
      const description = escapeHTML(service.description || "Contact us to learn more about this service.");
      const image = escapeHTML(service.image || "images/hero.png");
      const price = service.price ? `<p class="detail-price">${escapeHTML(service.price)}</p>` : "";
      const contactLink = `contact.html?service=${encodeURIComponent(service.name || "")}`;

      content.innerHTML = `
        <img class="detail-image" src="${image}" alt="${name}" onerror="this.onerror=null;this.src='images/hero.png';">
        <span class="detail-category">${category}</span>
        <h1>${name}</h1>
        <p class="detail-description">${description}</p>
        ${price}
        <a class="detail-contact" href="${contactLink}">Contact us about this service →</a>
      `;
      document.title = `${service.name || "Service Details"} | DigitalMAFA`;
    } catch (error) {
      console.error("Service details could not load:", error);
      content.innerHTML = '<p class="detail-status">Unable to load this service right now. Please try again later.</p>';
    }
  }

  loadServiceDetails();
})();
