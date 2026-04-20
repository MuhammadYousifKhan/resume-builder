import ImageKit from "@imagekit/nodejs";

const privateKey = process.env.IMAGEKIT_PRIVATE_KEY;
const publicKey = process.env.IMAGEKIT_PUBLIC_KEY;
const urlEndpoint = process.env.IMAGEKIT_URL_ENDPOINT;

if (!privateKey) {
  throw new Error(
    "Missing ImageKit private key. Set IMAGEKIT_PRIVATE_KEY in server/.env"
  );
}

const imageKit = new ImageKit({
  privateKey,
  ...(publicKey ? { publicKey } : {}),
  ...(urlEndpoint ? { urlEndpoint } : {}),
});

export default imageKit;
