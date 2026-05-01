const url = 'https://api.cloudinary.com/v1_1/dqxdbaet1/image/upload';

let apikey = '212833315186146'
let apisecret = 'st491gcziaAj9QqMa7amr-EjMP0'

export async function uploadToCloudinary(formData) {


  const response = await fetch(
   url,
    {
      method: "POST",
      body: formData
    }
  );

  const data = await response.json();

  console.log(data);
  
  return data.secure_url;
}
