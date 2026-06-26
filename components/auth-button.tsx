"use client"
import React from 'react'
import { Button } from './ui/button'
import { signIn, signOut, useSession } from 'next-auth/react'
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from "@/components/ui/dropdown-menu"
import { Avatar } from './ui/avatar'
import { AvatarFallback, AvatarImage } from '@radix-ui/react-avatar'

type Props = {}

const AuthButton = (props: Props) => {
  const {data: session, status} = useSession();  

  if(status === "loading"){
    return (
    <Button variant={'ghost'}>
        Loading...
    </Button>
    )
  }


if(!session){
    return (
        <Button variant={'outline'} onClick={()=>signIn('google')}>Signin</Button>
      )
}

return (
    <DropdownMenu>
    <DropdownMenuTrigger>
        <Avatar className='h-8 w-8'>
            <AvatarImage src={session.user?.image || ""}></AvatarImage>
            <AvatarFallback>{session.user?.name?.[0]}</AvatarFallback>
        </Avatar>
    </DropdownMenuTrigger>
    <DropdownMenuContent>
      <DropdownMenuItem onClick={()=>signOut()}>Sign out</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)
  
}

export default AuthButton