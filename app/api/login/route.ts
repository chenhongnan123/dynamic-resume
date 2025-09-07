import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ResultEnum, ResultMessageEnum } from '@/enums/httpEnum'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      username,
      password,
    } = body;
    const user = await prisma.user.findUnique({
      where: {
        username,
        password,
      },
      select: {
        username: true,
        avatar: true,
        email: true,
      },
    })
    console.log(user, 'user');
    if (user) {
      const result = {
        code: ResultEnum.SUCCESS,
        data: {
          user: {
            ...user,
            image: user.avatar,
            name: user.username,
          }
        },
        msg: ResultMessageEnum.SUCCESS
      }
      return NextResponse.json(result)
    }
    const result = {
      code: ResultEnum.LOGINFAILED,
      data: null,
      msg: ResultMessageEnum.LOGINFAILED
    }
    return NextResponse.json(result)
  } catch (e) {
    console.log(e);
    const result = {
      code: ResultEnum.SERVER_ERROR,
      data: {},
      msg: e
    }
    return NextResponse.json(result);
  }
}