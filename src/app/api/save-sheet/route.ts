import { api } from "@/config/axios.config";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const sheet = request.nextUrl.searchParams.get("sheet");
    const body = await request.json();

    if (typeof sheet !== "string") {
      return NextResponse.json(
        {
          success: true,
          message: "Sheet parameter is missing or not a string.",
        },
        { status: 400 }
      );
    }

    const sheetMap: { [key: string]: string | undefined } = {
      empresas: process.env.ENTERPRISE_GOOGLE_SHEET,
      "white-list": process.env.WHITE_LIST_GOOGLE_SHEET,
    };

    const sheetUrl = sheetMap[sheet];

    if (!sheetUrl) {
      return NextResponse.json(
        {
          success: true,
          message: "Sheet parameter is missing.",
        },
        { status: 400 }
      );
    }

    const formdata = new FormData();
    Object.keys(body).map((key) => {
      const value = body[key];
      formdata.set(key, value);
    });

    await api.post(sheetUrl, formdata);

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully",
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error(error);
    return NextResponse.json(
      {
        success: true,
        message: "Something went wrong.",
        error,
      },
      { status: 400 }
    );
  }
}
