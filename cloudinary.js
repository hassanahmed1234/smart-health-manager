const url = 'https://api.cloudinary.com/v1_1/dqxdbaet1/image/upload';

import dotenv from 'dotenv'

dotenv.config()

let apikey = process.env.cloudinaryapikey
let apisecret = process.env.cloudinaryapisecret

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
