"use client";
import HeroSection from '@/components/Hero';
import NewsLetter from '@/components/NewsLetter';
import ProductList from '@/components/ProductList';
import SearchBar from '@/components/SearchBar';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import React, { useEffect } from 'react'

const page = () => {
  const { status } = useSession();
  
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/sign-in")
    }
  }, [status, router])

  return (
    <main>
        <SearchBar />
        <HeroSection />
        <ProductList />
        <NewsLetter />
    </main>
  )
}

export default page