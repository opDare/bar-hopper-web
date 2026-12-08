/**
 * Bar Hopper — bar data
 * ---------------------------------------------------------------
 * Facts only: no ratings, no reviews, no "best of" lists.
 * To add a bar, copy one object and change the values.
 *
 * img      : photo of the bar interior, e.g. "medias/bars/pistol-cocktail.webp".
 * mapImg   : screenshot of the Google Maps pin, e.g. "medias/maps/pistol-map.webp".
 *            If omitted, medias/map-placeholder.webp is used.
 *
 * Files live in medias/bars/ and medias/maps/. Keep names lower-case, with
 * hyphens instead of spaces — GitHub Pages is case sensitive.
 */

const BARS = [
    {
        id: 1,
        name: "Pistol Cocktail Bar & Lounge", lat: 22.2820, lng: 114.1550,
        theme: "Cocktail lounge",
        district: "Central",
        address: "9/F, The Loop, 33 Wellington Street, Central",
        mapLink: "https://maps.google.com/?q=Pistol+Lounge+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 200,
        minimumCharge: 150,
        openingHours: "Daily 18:00 – late",
        phone: "+852 4485 6048",
        url: "https://instagram.com/pistol.lounge",
        img: "medias/bars/pistol-cocktail.webp",
        desc: "An intimate cocktail lounge on the ninth floor, with counter seating that puts the bartenders in full view. Late hours, low light, and a short list of stirred-down classics."
    },
    {
        id: 2,
        name: "INSHI 隱獅", lat: 22.28118, lng: 114.15548,
        theme: "Japanese whisky bar · Showa retro",
        district: "Central",
        address: "2/F, The Plaza LKF, 21 D'Aguilar Street, Lan Kwai Fong, Central",
        mapLink: "https://maps.google.com/?q=INSHI+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 300,
        minimumCharge: 150,
        openingHours: "Mon 12:00 – 21:00 · Tue–Thu 15:00 – 24:00 · Fri–Sun 17:00 – 02:00",
        phone: "",
        url: "",
        img: "medias/bars/inshi.webp",
        desc: "A Showa-retro whisky bar tucked into Lan Kwai Fong, built around a long Japanese whisky shelf. The house challenge: work through the list and your name goes on the wall."
    },
    {
        id: 3,
        name: "Bar de Luxe", lat: 22.284721, lng: 114.157986,
        theme: "Ginza-style cocktail bar",
        district: "Central",
        address: "7/F, The Steps, H Code, 45 Pottinger Street, Central",
        mapLink: "https://maps.google.com/?q=Bar+De+Luxe+H+Code+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 250,
        minimumCharge: 160,
        openingHours: "Mon–Thu 17:00 – 00:00 · Fri–Sat 17:00 – 02:00 · Sun closed",
        phone: "+852 3706 5716",
        url: "https://bardeluxehk.com",
        img: "medias/bars/bar-de-luxe.webp",
        desc: "A Ginza-style room with counter and sofa seating, run in the quiet, precise manner of a Tokyo hotel bar. Small room, so book ahead on weekends."
    },
    {
        id: 4,
        name: "Serendipity", lat: 22.2842, lng: 114.1759,
        theme: "Bar & restaurant",
        district: "Central",
        address: "2/F, The Workstation, 43 Staunton Street, Central",
        mapLink: "https://maps.google.com/?q=Serendipity+The+Workstation+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 300,
        minimumCharge: 150,
        openingHours: "Mon–Sun 14:00 – 02:00",
        phone: "+852 9082 2556",
        img: "medias/bars/serendipity.webp",
        url: "https://www.instagram.com/serendipity_central/",
        desc: "A bar and restaurant on Staunton Street with bookshelf-lined seating and a long service window, running from afternoon until two in the morning."
    },
    {
        id: 5,
        name: "The Pontiac", lat: 22.28158, lng: 114.15354,
        theme: "Neighbourhood cocktail bar",
        district: "Central",
        address: "13 Old Bailey Street, Central",
        mapLink: "https://maps.google.com/?q=The+Pontiac+13+Old+Bailey+Street+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 150,
        minimumCharge: 100,
        openingHours: "Mon–Fri 16:00–01:00 · Sat 14:00–01:00 · Sun 14:00–00:00",
        phone: "",
        url: "https://www.thepontiac.com/",
        img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1200&q=80",
        desc: "A small walk-in only bar on Old Bailey Street with exposed brick walls and mismatched stools. Cocktails are all priced under HK$115, and the staff are happy to make off-menu drinks based on your preferences."
    },
    {
        id: 6,
        name: "The Aubrey", lat: 22.28194, lng: 114.15941,
        theme: "Japanese izakaya bar",
        district: "Central",
        address: "25/F, Mandarin Oriental, 5 Connaught Road, Central",
        mapLink: "https://maps.google.com/?q=The+Aubrey+Mandarin+Oriental+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 400,
        minimumCharge: 250,
        openingHours: "Mon–Sun 12:00 – late",
        phone: "+852 2825 4001",
        url: "https://www.mandarinoriental.com/zh-hk/hong-kong/victoria-harbour/dine/the-aubrey",
        img: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=80",
        desc: "A Japanese izakaya-style bar on the 25th floor of the Mandarin Oriental, with harbour views. Features an omakase cocktail bar and an extensive collection of Japanese gin, whisky, and awamori."
    },
    {
        id: 7,
        name: "Bar Sepia", lat: 22.280972, lng: 114.155528,
        theme: "Listening bar · Japanese sake",
        district: "Central",
        address: "10/F, Cosmo Building, 8–11 Lan Kwai Fong, Central",
        mapLink: "https://maps.google.com/?q=Bar+Sepia+Cosmo+Building+Lan+Kwai+Fong+Central",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 200,
        minimumCharge: 150,
        openingHours: "Mon–Sat 18:00 – 02:00 · Sun closed",
        phone: "+852 6216 2994",
        url: "https://www.bar-sepia.com/",
        img: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80",
        desc: "A listening bar focused on music and quiet conversation, with a strict 'speak softly' policy and a maximum group size of four. Serves Japanese sake and cocktails, with a 2-hour seating time per booking (can stay longer if no subsequent reservation)."
    },
    {
        id: 8,
        name: "COA", lat: 22.2838, lng: 114.1513,
        theme: "Agave spirits bar",
        district: "Central",
        address: "Shop A, LG/F, Wah Shin House, 6-10 Shin Hing Street, Central",
        mapLink: "https://maps.google.com/?q=COA+Shin+Hing+Street+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 250,
        minimumCharge: 150,
        openingHours: "Tue–Sun 18:00 – late · Mon closed (walk-in only)",
        phone: "+852 2813 5787",
        url: "https://coa.com.hk/",
        img: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1200&q=80",
        desc: "A shrine to agave spirits, with a 41-page tequila and mezcal menu. No reservations, queue up before opening, and the bar offers a street session menu so you can drink while waiting."
    }
];

// Shape reference for editors / VS Code type checking.
const barType = {
    id: 0,
    name: "Bar name",
    lat: 1, 
    lng: 1,
    theme: "Cocktail",
    district: "Central",
    address: "12 ABC Street, Central",
    mapLink: "https://maps.google.com/?q=",
    mapImg: "medias/map-placeholder.webp",
    avgSpend: 200,
    minimumCharge: 150,
    openingHours: "18:00 – 02:00",
    phone: "+852 1234 5678",
    url: "https://instagram.com/example",
    img: "medias/placeholder.webp",
    desc: "One or two factual sentences."
};
