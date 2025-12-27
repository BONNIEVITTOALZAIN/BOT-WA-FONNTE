const axios = require("axios");
const express = require("express");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const cron = require("node-cron");

dotenv.config();

const app = express();
app.use(bodyParser.json());

const FONNTE_TOKEN = process.env.FONNTE_TOKEN;
const GROUP_ID = process.env.GROUP_ID;

async function sendGroupMessage(message) {
  try {
    const response = await axios.post(
      "https://api.fonnte.com/send",
      {
        target: GROUP_ID,
        message: message,
      },
      {
        headers: {
          Authorization: FONNTE_TOKEN,
        },
      }
    );

    console.log("Pesan terkirim:", message);
  } catch (error) {
    console.error("Gagal kirim pesan:", error.response?.data || error.message);
  }
}


cron.schedule(
  "0 19 * * 3",
  () => {
    sendGroupMessage(`Assalamualaikum dan selamat malam, rekan-rekan sekalian
Salam Informatika 🔥🔥🔥

Sekadar mengingatkan kepada temen² semua bahwa besok kita akan melaksanakan agenda *Kamis Gaber*, agenda non-proker kita dengan mengenakan *Jahim HIMIF* setiap hari Kamis sebagai bentuk solidaritas dan kekompakan kita sebagai pengurus *HIMIF UMDP* 🔥

Terima kasih dan Salam Informatika!

#MudaKreatifBerwawasanGlobal
#HIMIFUMDP
#KabinetKarsadhana`);
  },
  {
    timezone: "Asia/Jakarta",
  }
);

cron.schedule(
  "0 7 * * 4",
  () => {
    sendGroupMessage(`Assalamualaikum dan selamat malam, rekan-rekan sekalian
Salam Informatika 🔥🔥🔥

Sekadar mengingatkan kepada temen² semua bahwa hari ini kita akan melaksanakan agenda *Kamis Gaber*, agenda non-proker kita dengan mengenakan *Jahim HIMIF* setiap hari Kamis sebagai bentuk solidaritas dan kekompakan kita sebagai pengurus *HIMIF UMDP* 🔥

Terima kasih dan Salam Informatika!

#MudaKreatifBerwawasanGlobal
#HIMIFUMDP
#KabinetKarsadhana`);
  },
  {
    timezone: "Asia/Jakarta",
  }
);

app.listen(process.env.PORT, () => {
  console.log(`🤖 Bot WhatsApp aktif di port ${process.env.PORT}`);
});

