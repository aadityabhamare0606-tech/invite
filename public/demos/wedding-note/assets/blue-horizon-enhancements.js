(() => {
  const eventArtwork = [
    {
      image: "celebration-mehendi.webp",
      description: "An evening of henna, music and joyful moments with our families.",
    },
    {
      image: "celebration-haldi.webp",
      description: "A bright morning of blessings, laughter and a little golden glow.",
    },
    {
      image: "celebration-reception.webp",
      description: "An elegant evening to raise a toast to the beginning of forever.",
    },
  ];

  const letterObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("letter-revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 })
    : null;

  const createIcon = (paths) => {
    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = paths;
    return icon;
  };

  const escapeCalendarText = (value) =>
    value.replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");

  const formatCalendarDate = (date) => {
    const pad = (value) => String(value).padStart(2, "0");
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
  };

  const formatCalendarTimestamp = () =>
    new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

  const buildEventDate = (dateText, timeText) => {
    const dateMatch = dateText.match(/([A-Za-z]+),?\s+([A-Za-z]+)\s+(\d{1,2})(?:st|nd|rd|th)?\s+(\d{4})/);
    const timeMatch = timeText.match(/(\d{1,2})(?::(\d{2}))?\s*(am|pm)/i);
    if (!dateMatch || !timeMatch) return null;

    const months = [
      "january", "february", "march", "april", "may", "june",
      "july", "august", "september", "october", "november", "december",
    ];
    const month = months.indexOf(dateMatch[2].toLowerCase());
    if (month < 0) return null;

    const hour = Number(timeMatch[1]) % 12 + (timeMatch[3].toLowerCase() === "pm" ? 12 : 0);
    const start = new Date(
      Number(dateMatch[4]),
      month,
      Number(dateMatch[3]),
      hour,
      Number(timeMatch[2] || 0),
    );
    if (Number.isNaN(start.getTime())) return null;
    return start;
  };

  const addCalendarDownload = (button, name, dateText, timeText, location) => {
    const start = buildEventDate(dateText, timeText);
    if (!start) {
      button.disabled = true;
      button.title = "The event date or time could not be read.";
      return;
    }

    button.addEventListener("click", () => {
      const end = new Date(start.getTime() + 3 * 60 * 60 * 1000);
      const calendar = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Blue Horizon//Wedding Invitation//EN",
        "BEGIN:VEVENT",
        `UID:${formatCalendarDate(start)}-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}@blue-horizon.local`,
        `DTSTAMP:${formatCalendarTimestamp()}`,
        `DTSTART:${formatCalendarDate(start)}`,
        `DTEND:${formatCalendarDate(end)}`,
        `SUMMARY:${escapeCalendarText(`Abhishek & Kanika - ${name}`)}`,
        `LOCATION:${escapeCalendarText(location)}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");
      const url = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
      const download = document.createElement("a");
      download.href = url;
      download.download = `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.ics`;
      download.style.position = "fixed";
      download.style.left = "-9999px";
      download.style.width = "1px";
      download.style.height = "1px";
      download.style.opacity = "0";
      document.body.append(download);
      download.click();
      download.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  };

  const enhanceEventCard = (card, index) => {
    if (card.dataset.blueHorizonEnhanced) return;
    const back = card.querySelector(".event-card-back");
    const label = back && back.children[0];
    const separator = back && back.children[1];
    const details = back && back.children[2];
    const title = label && label.querySelector("h3");
    const date = details && details.querySelector(":scope > p");
    const location = details && details.querySelector(":scope > div p");
    const time = details && details.querySelector(":scope > div:nth-of-type(2) p");
    const artwork = eventArtwork[index];
    if (!back || !label || !separator || !details || !title || !date || !location || !time || !artwork) return;

    card.dataset.blueHorizonEnhanced = "true";
    label.classList.add("event-card-label");
    separator.classList.add("event-card-separator");
    details.classList.add("event-card-details");

    const image = document.createElement("img");
    image.className = "event-card-art";
    image.src = `./assets/${artwork.image}`;
    image.alt = `${title.textContent.trim()} celebration illustration`;
    image.loading = "lazy";
    image.decoding = "async";
    back.prepend(image);

    const note = document.createElement("p");
    note.className = "event-card-note";
    note.textContent = artwork.description;
    back.insertBefore(note, separator);

    const actions = document.createElement("div");
    actions.className = "event-card-actions";

    const directions = document.createElement("a");
    directions.className = "event-card-direction";
    directions.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(location.textContent.trim())}`;
    directions.target = "_blank";
    directions.rel = "noopener noreferrer";
    directions.setAttribute("aria-label", `Get directions to ${location.textContent.trim()} for ${title.textContent.trim()}`);
    directions.append(createIcon('<path d="M20 10.1c0 5.1-8 11.4-8 11.4S4 15.2 4 10.1a8 8 0 1 1 16 0Z"></path><circle cx="12" cy="10" r="2.5"></circle>'));
    directions.append(document.createTextNode("Get directions"));

    const calendar = document.createElement("button");
    calendar.className = "event-card-calendar";
    calendar.type = "button";
    calendar.append(createIcon('<rect x="3" y="4" width="18" height="17" rx="2"></rect><path d="M16 2v4M8 2v4M3 9h18"></path>'));
    calendar.append(document.createTextNode("Add to calendar"));
    addCalendarDownload(calendar, title.textContent.trim(), date.textContent.trim(), time.textContent.trim(), location.textContent.trim());

    actions.append(directions, calendar);
    back.append(actions);

  };

  const enhanceVenueAndLetter = () => {
    const venue = document.querySelector(".venue-section .venue-plaque");
    if (venue && !venue.querySelector(".venue-route-map")) {
      const map = document.createElement("figure");
      map.className = "venue-route-map";

      const mapImage = document.createElement("img");
      mapImage.src = "./assets/rajwada-route.svg";
      mapImage.alt = "Illustrated route map to Rajwada Lawns; schematic and not to scale.";
      mapImage.loading = "lazy";
      mapImage.decoding = "async";

      const caption = document.createElement("figcaption");
      caption.innerHTML = "<span>Rajwada Lawns</span><span>Illustrated route · not to scale</span>";
      map.append(mapImage, caption);
      venue.append(map);
    }

    document.querySelectorAll(".message-block").forEach((section) => {
      const mobileLetter = section.querySelector(":scope > .relative.flex.flex-col.items-center");
      const desktopLetter = section.querySelector(":scope > div:last-child > div:nth-child(2)");
      [mobileLetter, desktopLetter].filter(Boolean).forEach((letter) => {
        letter.classList.add("blue-horizon-letter");
        if (letter.dataset.blueHorizonLetterObserved) return;
        letter.dataset.blueHorizonLetterObserved = "true";
        if (letterObserver) letterObserver.observe(letter);
        else letter.classList.add("letter-revealed");
      });
    });
  };

  const enhanceInvitation = () => {
    const cards = document.querySelectorAll(".celebrations-block .event-card");
    cards.forEach(enhanceEventCard);
    enhanceVenueAndLetter();
    if (cards.length >= eventArtwork.length && document.querySelector(".venue-route-map")) {
      observer.disconnect();
    }
  };

  const observer = new MutationObserver(enhanceInvitation);
  observer.observe(document.documentElement, { childList: true, subtree: true });
  enhanceInvitation();
})();
