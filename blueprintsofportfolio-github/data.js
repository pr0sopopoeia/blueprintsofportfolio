// Edit this file to update your profile, dates, and flash designs.
window.SITE = {
  name: "blueprintsofportrait",
  instagram: "blueprintsofportrait", // Instagram username without @
  email: "contact.prosopopoeia@gmail.com",

  // Every Sunday up to the end date (YYYY-MM-DD) is listed automatically.
  // Past dates are hidden automatically.
  slots: (function (endDate, time) {
    var list = [], d = new Date(), end = new Date(endDate + "T00:00:00");
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() + ((7 - d.getDay()) % 7)); // next Sunday (or today)
    for (; d <= end; d.setDate(d.getDate() + 7)) {
      list.push({
        date: d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"),
        time: time
      });
    }
    return list;
  })("2027-02-28", "13:00"),

  // Add designs in the images folder. Set sold: true when unavailable.
  flash: [
    { title: "star", image: "images/flash-01.svg", note: "5cm+", sold: false },
    { title: "dagger", image: "images/flash-02.svg", note: "8cm+", sold: false },
    { title: "heart", image: "images/flash-03.svg", note: "6cm+", sold: true }
  ]
};
