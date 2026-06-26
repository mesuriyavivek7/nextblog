import React from 'react'
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import Link from 'next/link'
import { Button } from './ui/button'
import { Heart, MessageCircle } from 'lucide-react'
import clsx from 'clsx'

type Props = {}

function PostCard({}: Props) {
  const likeLoading = false
  const liked = true
  return (
    <Card>
    <CardHeader>
      <div className='flex items-center space-x-4'>
         <Avatar>
            <AvatarImage src={'./profile.jpeg'}></AvatarImage>
            <AvatarFallback>A</AvatarFallback>
         </Avatar>
         <div>
            <p className='text-sm font-medium'>{"Vivek"}</p>
            <p className='text-xs text-muted-foreground'>
                {"20-01-2005"}
            </p>
         </div>
      </div>
      <CardTitle>
         <Link href={'/posts/1'} className='hover:underline'></Link>
      </CardTitle>
    </CardHeader>
  <CardContent>
    <p>Card Content</p>
  </CardContent>
  <CardFooter className='flex items-center space-x-4'>
    <Button variant={"ghost"} size={'sm'} className='flex items-center space-x-1'>
        <Heart className={clsx("",{
            "animate-pulse":likeLoading,
            "fill-red-500 text-red-500": liked
        })}/>
        <span>10</span>
    </Button>
    <Button variant={"ghost"} size={'sm'} className='flex items-center space-x-1'>
        <MessageCircle></MessageCircle>
        <span>5</span>
    </Button>
  </CardFooter>
</Card>
  )
}

export default PostCard