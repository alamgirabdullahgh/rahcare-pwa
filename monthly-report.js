import{requireAuth,mountMonthlyReport}from"https://alamgirabdullahgh.github.io/rahcare-pwa/common.js?v=17";
const start=mountMonthlyReport();
requireAuth(u=>{document.getElementById("rptWrap").style.display="block";start(u)});
