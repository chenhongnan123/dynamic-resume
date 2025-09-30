import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { ResultEnum, ResultMessageEnum } from '@/enums/httpEnum'

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      username,
      password,
      email,
    } = body;

    // 验证必填字段
    if (!username || !password) {
      const result = {
        code: ResultEnum.MISSPARAMS,
        data: null,
        msg: '用户名和密码不能为空'
      }
      return NextResponse.json(result)
    }

    // 检查用户名是否已存在
    const existingUser = await prisma.user.findUnique({
      where: {
        username,
      },
    });

    if (existingUser) {
      const result = {
        code: ResultEnum.SERVER_ERROR,
        data: null,
        msg: '用户名已存在'
      }
      return NextResponse.json(result)
    }

    // 创建新用户
    const newUser = await prisma.user.create({
      data: {
        username,
        password,
        email: email || '',
        sub: `local_${Date.now()}`, // 生成本地用户的唯一标识
        platform: 'local',
        avatar: '', // 默认头像为空
      },
      select: {
        id: true,
        username: true,
        email: true,
        avatar: true,
        createdAt: true,
      }
    });

    const result = {
      code: ResultEnum.SUCCESS,
      data: {
        user: {
          ...newUser,
          image: newUser.avatar,
          name: newUser.username,
        }
      },
      msg: '注册成功'
    }
    return NextResponse.json(result)
  } catch (e) {
    console.log(e);
    const result = {
      code: ResultEnum.SERVER_ERROR,
      data: null,
      msg: '注册失败，请稍后重试'
    }
    return NextResponse.json(result);
  }
}

