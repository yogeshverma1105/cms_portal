
<<<<<<< Updated upstream


const baseUrlUat = process.env.NEXT_PUBLIC_API_URL_UAT;
const baseUrlPro = process.env.NEXT_PUBLIC_API_URL_PRO;
const baseUrl = process.env.NEXT_PUBLIC_API_URL;

=======
const baseUrl = process.env.NEXT_PUBLIC_API_URL;
console.log(baseUrl)
>>>>>>> Stashed changes

if (!baseUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is not configured");
}

export default baseUrl;
