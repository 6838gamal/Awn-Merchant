
"use client";

import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { useTranslation } from "@/hooks/use-translation";
import { MessageSquare } from "lucide-react";

export default function AounChatPage() {
  const { t } = useTranslation();

  return (
    <div className="flex flex-col items-center justify-center h-full text-center">
      <MessageSquare className="w-16 h-16 mb-4 text-primary" />
      <h1 className="text-2xl font-bold tracking-tight">{t('aounChatDevTitle')}</h1>
      <p className="text-muted-foreground max-w-md mt-2">{t('aounChatDevDesc')}</p>
    </div>
  );
}
