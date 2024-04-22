// export function generateId() {
//   return Math.round(Date.now() + Math.random() * 1e8).toString(36);
// }

// export const notify = {
//   usedArr: new Array(10),
//   getLen() {
//     const len = this.usedArr.length;
//     for (let i = 0; i < len; i++) {
//       if (!this.usedArr[i]) {
//         // empty number ?
//         this.usedArr[i] = true; // assign it
//         return i;
//       }
//     }
//   },

//   show(msg, settings = {}) {
//     const { bgClass, duration, delay } = {
//       bgClass: "alert-primary",
//       duration: 1000,
//       delay: 2000,
//       ...settings,
//     };
//     const el = document.createElement("div");
//     el.className = `notify-box alert ${bgClass}`;
//     el.style.transition = `transform ${duration}ms`;
//     el.innerHTML = msg;
//     document.querySelector("body").appendChild(el);

//     let len = this.getLen();
//     el.style.top = len * el.offsetHeight + "px";

//     requestAnimationFrame(() => {
//       el.classList.add("show-notify");

//       setTimeout(() => {
//         el.classList.remove("show-notify");

//         setTimeout(() => {
//           el.parentNode.removeChild(el);
//           this.usedArr[len] = false;
//         }, `${duration + 300}`);
//       }, `${delay}`);
//     });
//   },
// };

// export const backupRepo = {
//   set(ob, key) {
//     localStorage.setItem(key, JSON.stringify(ob));
//   },
//   get(key) {
//     const ob = localStorage.getItem(key);
//     return this.has(key) ? JSON.parse(ob) : null;
//   },
//   has(key) {
//     return localStorage.getItem(key) ? true : false;
//   },
//   delete(key) {
//     localStorage.removeItem(key);
//   },
// };

// /* ========================= */
// /* ========================= */
// /* ========================= */
// /* ========================= */
// /* ========================= */
// export const productsOb = {
//   1: { id: 1, title: "product 1", price: 30 },
//   2: { id: 2, title: "product 2", price: 40 },
//   3: { id: 3, title: "product 3", price: 50 },
//   4: { id: 4, title: "product 4", price: 10 },
// };
