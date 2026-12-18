import dotenv from "dotenv";
dotenv.config({ path: "./backend/.env" });

import { SolapiMessageService } from "solapi";

const apiKey = process.env.COOLSMS_API_KEY;
const apiSecret = process.env.COOLSMS_API_SECRET;
const sender = (process.env.COOLSMS_SENDER || "").replace(/[^0-9]/g, "");

const messageService = new SolapiMessageService(apiKey, apiSecret);

export async function sendSMS(to, text) {
  try {
    const result = await messageService.sendOne({
      to,
      from: sender,
      text
    });

    return result;
  } catch (error) {
    console.error("❌ 문자 전송 중 오류 발생");
    throw error;
  }
}

export default { sendSMS };
