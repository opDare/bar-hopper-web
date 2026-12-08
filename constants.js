/**
 * Bar Hopper — bar data
 * ---------------------------------------------------------------
 * Facts only: no ratings, no reviews, no "best of" lists.
 * To add a bar, copy one object and change the values.
 *
 * img      : photo of the bar interior. Replace with "./medias/<file>.webp".
 * mapImg   : screenshot of the Google Maps pin. Replace with "./medias/<file>.webp".
 *            If omitted, ./medias/map-placeholder.webp is used.
 */

const BARS = [
    {
        id: 1,
        name: "Pistol Cocktail Bar & Lounge",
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
        img: "https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&w=1200&q=80",
        desc: "An intimate cocktail lounge on the ninth floor, with counter seating that puts the bartenders in full view. Late hours, low light, and a short list of stirred-down classics."
    },
    {
        id: 2,
        name: "INSHI 隱獅",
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
        img: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=1200&q=80",
        desc: "A Showa-retro whisky bar tucked into Lan Kwai Fong, built around a long Japanese whisky shelf. The house challenge: work through the list and your name goes on the wall."
    },
    {
        id: 3,
        name: "Bar de Luxe",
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
        img: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=1200&q=80",
        desc: "A Ginza-style room with counter and sofa seating, run in the quiet, precise manner of a Tokyo hotel bar. Small room, so book ahead on weekends."
    },
    {
        id: 4,
        name: "Serendipity",
        theme: "Bar & restaurant",
        district: "Central",
        address: "2/F, The Workstation, 43 Staunton Street, Central",
        mapLink: "https://maps.google.com/?q=Serendipity+The+Workstation+Central+Hong+Kong",
        mapImg: "medias/map-placeholder.webp",
        avgSpend: 300,
        minimumCharge: 150,
        openingHours: "Mon–Sun 14:00 – 02:00",
        phone: "+852 9082 2556",
        url: "",
        img: "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?auto=format&fit=crop&w=1200&q=80",
        desc: "A bar and restaurant on Staunton Street with bookshelf-lined seating and a long service window, running from afternoon until two in the morning."
    }
];

// Shape reference for editors / VS Code type checking.
const barType = {
    id: 1,
    name: "Bar name",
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
