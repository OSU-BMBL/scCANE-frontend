import { NextRequest, NextResponse } from "next/server";
import { getServerSideConfig } from "@/app/config/server";
import { ERROR_OK, LOCAL_BASE_URL, scCANEPath } from "@/app/constant";
import { prettyObject } from "@/app/utils/format";

const serverConfig = getServerSideConfig();

function get_baseurl(): string {
  let baseUrl = serverConfig.baseUrl ?? LOCAL_BASE_URL;

  if (!baseUrl.startsWith("http")) {
    baseUrl = `http://${baseUrl}`;
  }

  if (baseUrl.endsWith("/")) {
    baseUrl = baseUrl.slice(0, -1);
  }
  return baseUrl;
}

async function handleGet(request: NextRequest) {
  const example_mode = request.nextUrl.searchParams.get("example_mode") ?? false;
  const baseUrl = get_baseurl();
  const path = scCANEPath.SampleData;
  const fetchUrl = example_mode ? `${baseUrl}/${path}?example_mode=${example_mode}` : `${baseUrl}/${path}`;
  try {
    const res = await fetch(fetchUrl, {
      method: "GET",
    });
    return res;
  } catch (e: any) {
    console.error(e);
  }
}

export const GET = handleGet;