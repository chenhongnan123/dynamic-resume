"use client"
import {Button} from "@nextui-org/react";
import { BsGithub } from "react-icons/bs";
import { signIn } from "next-auth/react";
import { useTranslation } from 'react-i18next';
import { useState, useMemo } from 'react';
import { Input } from "@nextui-org/react"
import { httpPost, httpGet } from "@/lib/api";
import Link from "next/link";

export default function Login() {
    const loginWidthGithub = async () => {
      signIn("github", { // 登录方法，第一个参数标注平台
        callbackUrl: `${window.location.origin}`, // 设置登录成功后的回调地址
      });
    };
    const { t, i18n } = useTranslation();
    const langName = i18n.language;
    const inputStyles = 'block w-full rounded-md border-0 px-3.5 py-2 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-600 sm:text-sm sm:leading-6'
    const [account, setAccount] = useState('');
    const [password, setPassword] = useState('');
    const [ isAccountInvalid, setIsAccountInvalid ] = useState(false)
    const [ errorMessageAccount, setErrorMessageAccount ] = useState('')
    const [ isPasswordInvalid, setIsPasswordInvalid ] = useState(false)
    const [ errorMessagePassword, setErrorMessagePassword ] = useState('')

    const login = async () => {
      if (!account) {
        setIsAccountInvalid(true);
        setErrorMessageAccount('请输入账号');
        return;
      }
      if (!password) {
        setIsPasswordInvalid(true);
        setErrorMessagePassword('请输入密码');
        return;
      }
      const payload = {
        username: account,
        password,
      };
      const result: any = await httpPost(`${window.location.origin}/api/login`, payload)
      if (result) {
        window.enqueueSnackbar('登录成功', { variant: "success" } );
        sessionStorage.setItem('session', JSON.stringify(result));
        window.location.href = `${window.location.origin}/en/view/${result.user.username}`;
      }
      setIsAccountInvalid();
      setErrorMessageAccount('');
      setIsPasswordInvalid(false);
      setErrorMessagePassword('');
    };
    
    return <section className="h-96 flex flex-col justify-center items-center">
      <div className="text-2xl font-bold my-4">{t('profile.loginTitle')}</div>
      <Input
      value={account}
      type="text"
      label={t('profile.account')}
      variant="bordered"
      isInvalid={isAccountInvalid}
      color={isAccountInvalid ? "danger" : "success"}
      errorMessage={errorMessageAccount}
      onValueChange={(value: string) => {
          setAccount(value);
      }}
      className="w-full md:w-96 mt-5"
      autoFocus
      />
      <Input
      value={password}
      type="password"
      label={t('profile.password')}
      variant="bordered"
      isInvalid={isPasswordInvalid}
      color={isPasswordInvalid ? "danger" : "success"}
      errorMessage={errorMessagePassword}
      onValueChange={(value: string) => {
          setPassword(value);
      }}
      className="w-full md:w-96 mt-5"
      />
      <Button
      color="primary"
      className="w-full md:w-96 text-xl mt-5"
      onClick={login}
      >
        {t('profile.login')}
      </Button>
      {/* <Button
      color="primary"
      className="w-full md:w-96 text-xl mt-5"
      onClick={login}
      >
        {t('profile.regist')}
      </Button> */}
      <Button
      color="default"
      startContent={<BsGithub/>}
      className="w-full md:w-96 text-xl mt-5"
      onClick={loginWidthGithub}
      >
        {t('profile.loginWithGitHub')}
      </Button>
      
      <div className="mt-4 text-center">
        <span className="text-gray-600">{t('profile.noAccount')} </span>
        <Link href={`/${langName}/register`} className="text-blue-600 hover:text-blue-800 underline">
          {t('profile.register')}
        </Link>
      </div>
    </section>
  }