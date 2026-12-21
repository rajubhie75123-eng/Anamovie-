```javascript
const animeData = [
  {
    id: "naruto-shippuden",
    title: "Naruto Shippuden",
    altTitle: "Naruto: Shippuuden",
    poster: "https://cdn.myanimelist.net/images/anime/1565/111305.jpg",
    type: "Series",
    status: "Completed",
    languages: ["Hindi", "Tamil", "Telugu", "Sub"],
    synopsis: "Naruto Uzumaki returns after two and a half years of training to protect his friends and the Hidden Leaf Village.",
    episodes: [
      {
        ep: 1,
        title: "Homecoming",
        servers: {
          Hindi: [
            "https://your-embed-host.com/e/hindi-ep1"
          ],
          Tamil: [
            "https://your-embed-host.com/e/tamil-ep1"
          ],
          Sub: [
            "https://your-embed-host.com/e/sub-ep1"
          ]
        }
      },
      {
        ep: 2,
        title: "The Akatsuki Makes Its Move",
        servers: {
          Hindi: [
            "https://your-embed-host.com/e/hindi-ep2"
          ]
        }
      }
    ]
  }
];
