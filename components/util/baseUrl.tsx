

// // const  baseUrl= "http://192.168.0.100:8000/v1/api/";
// const  baseUrl= "http://127.0.0.1:8000/v1/api/";

// export default baseUrl;
// // http://127.0.0.1:8000/v1/api/consumer-mobile-data/
const baseUrlUat = process.env.NEXT_PUBLIC_API_URL_UAT;
const baseUrlPro = process.env.NEXT_PUBLIC_API_URL_PRO;
const baseUrl = process.env.NEXT_PUBLIC_API_URL;
console.log("baseUrlUat", baseUrlUat);
console.log("baseUrlPro", baseUrlPro);
console.log("baseUrl", baseUrl);

if (!baseUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

export default baseUrl;