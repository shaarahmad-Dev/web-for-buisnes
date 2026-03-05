const images = [
    "motor.jpg",        // الصورة الأولى
    "pump.jpg",
    "compressor.jpg",
    "capacitor.jpg"
];

let index = 0;
const header = document.getElementById("mainHeader");

// أول صورة
header.style.backgroundImage =
"linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('" + images[0] + "')";

// تغيير الصورة كل 5 ثواني (Creative)
setInterval(() => {
    index = (index + 1) % images.length;
    header.style.backgroundImage =
    "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('" + images[index] + "')";
}, 5000);