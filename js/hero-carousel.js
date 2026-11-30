document.addEventListener('alpine:init', () => {
  Alpine.data('heroCarousel', () => ({
    active: 0,
    autorotate: true,
    autorotateDelay: 10000,
    autorotateTiming: 2500,
    items: [
        {
            "img": "2026-winterschool-1.jpg",
            "alt": "Group photo of the UpGrade Mobility Winter School 2026 participants in a vehicle lab"
        },
        {
            "img": "2026-winterschool-2.jpg",
            "alt": "Winter School 2026 participants in safety vests in front of a tram at the KVV depot"
        },
        {
            "img": "2026-winterschool-3.jpg",
            "alt": "Winter School 2026 participants visiting a mobility museum"
        },
        {
            "img": "2026-winterschool-4.jpg",
            "alt": "Talk on ride sharing during the UpGrade Mobility Winter School 2026"
        },
        {
            "img": "2026-winterschool-5.jpg",
            "alt": "Doctoral researchers in a group discussion at the Winter School 2026"
        },
        {
            "img": "2026-winterschool-6.jpg",
            "alt": "Winter School 2026 participants during the visit to Daimler Buses in Mannheim"
        },
        {
            "img": "2026-winterschool-7.jpg",
            "alt": "Guided tour next to a tram at the KVV depot during the Winter School 2026"
        },
        {
            "img": "2026-winterschool-8.jpg",
            "alt": "Presentation session at the UpGrade Mobility Winter School 2026"
        }
    ],
    init() {
      if (this.autorotate) {
        this.autorotateTimeout = setTimeout(() => {
          this.autorotateInterval = setInterval(() => {
            this.active = this.active + 1 === this.items.length ? 0 : this.active + 1;
          }, this.autorotateTiming);
        }, this.autorotateDelay);
      }
    },
    stopAutorotate() {
      clearTimeout(this.autorotateTimeout);
      clearInterval(this.autorotateInterval);
      this.autorotateTimeout = null;
      this.autorotateInterval = null;
    },
  }));
});
