import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Crown, 
  Check, 
  Copy, 
  Sparkles, 
  Clock,
  Zap,
  Shield,
  Infinity
} from "lucide-react";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";

export default function Upgrade() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  const PIX_KEY = "4e849133-401b-4a42-a46b-a928446dcd9achave";

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const currentUser = await base44.auth.me();
      setUser(currentUser);
    } catch (error) {
      console.error("Erro ao carregar usuário:", error);
    } finally {
      setLoading(false);
    }
  };

  const copyPixKey = () => {
    navigator.clipboard.writeText(PIX_KEY);
    setCopied(true);
    toast.success("Chave PIX copiada!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaymentConfirmation = async () => {
    try {
      toast.info("Aguardando confirmação do pagamento...");
      toast.info("Após efetuar o pagamento, aguarde alguns minutos para a confirmação automática ou entre em contato conosco.");
    } catch (error) {
      console.error("Erro:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const translationsLeft = Math.max(0, 10 - (user?.translations_used || 0));
  const isPremium = user?.has_premium && user?.premium_expires_at && new Date(user.premium_expires_at) > new Date();

  if (isPremium) {
    return (
      <div className="min-h-screen p-6 md:p-10">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <Card className="border-2 border-yellow-300 bg-gradient-to-br from-yellow-50 to-orange-50 shadow-2xl">
              <CardHeader className="text-center pb-6">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg">
                  <Crown className="w-10 h-10 text-white" />
                </div>
                <CardTitle className="text-3xl font-bold text-slate-800">
                  Você é Premium! 🎉
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <p className="text-lg text-slate-700 mb-4">
                    Aproveite traduções ilimitadas até:
                  </p>
                  <Badge className="text-lg px-6 py-2 bg-gradient-to-r from-yellow-500 to-orange-500">
                    {new Date(user.premium_expires_at).toLocaleDateString('pt-BR', {
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric'
                    })}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
                  <div className="bg-white rounded-xl p-4 text-center shadow-md">
                    <Infinity className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                    <p className="font-semibold text-slate-800">Traduções Ilimitadas</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-md">
                    <Zap className="w-8 h-8 mx-auto mb-2 text-yellow-600" />
                    <p className="font-semibold text-slate-800">Prioridade</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 text-center shadow-md">
                    <Shield className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <p className="font-semibold text-slate-800">Suporte Premium</p>
                  </div>
                </div>

                <Button
                  onClick={() => navigate(createPageUrl("Home"))}
                  className="w-full h-14 text-lg bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                >
                  Começar a Traduzir
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6 md:p-10">
      <div className="max-w-4xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl shadow-lg mb-4">
            <Crown className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent mb-3">
            Upgrade Premium
          </h1>
          <p className="text-lg text-slate-600">
            Desbloqueie traduções ilimitadas por 3 meses
          </p>
        </motion.div>

        {translationsLeft > 0 && (
          <Alert className="border-2 border-blue-200 bg-blue-50">
            <Sparkles className="h-5 w-5 text-blue-600" />
            <AlertDescription className="text-blue-900 font-medium">
              Você ainda tem {translationsLeft} {translationsLeft === 1 ? 'tradução gratuita' : 'traduções gratuitas'} disponíveis!
            </AlertDescription>
          </Alert>
        )}

        {translationsLeft === 0 && (
          <Alert className="border-2 border-orange-200 bg-orange-50">
            <Clock className="h-5 w-5 text-orange-600" />
            <AlertDescription className="text-orange-900 font-medium">
              Você usou todas as suas traduções gratuitas. Faça o upgrade para continuar!
            </AlertDescription>
          </Alert>
        )}

        <div className="grid md:grid-cols-2 gap-8">
          {/* Plano Gratuito */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="border-2 border-slate-200 h-full">
              <CardHeader className="bg-slate-50 border-b">
                <CardTitle className="text-2xl">Plano Gratuito</CardTitle>
                <p className="text-3xl font-bold text-slate-800 mt-2">R$ 0</p>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">10 traduções gratuitas</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">Todos os tipos de conteúdo</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-700">5 idiomas disponíveis</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Plano Premium */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-4 border-yellow-400 bg-gradient-to-br from-yellow-50 to-orange-50 h-full shadow-2xl relative overflow-hidden">
              <div className="absolute top-4 right-4">
                <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white">
                  Recomendado
                </Badge>
              </div>
              <CardHeader className="border-b border-yellow-200">
                <CardTitle className="text-2xl flex items-center gap-2">
                  <Crown className="w-6 h-6 text-yellow-600" />
                  Plano Premium
                </CardTitle>
                <div className="flex items-baseline gap-2 mt-2">
                  <p className="text-4xl font-bold bg-gradient-to-r from-yellow-600 to-orange-600 bg-clip-text text-transparent">
                    R$ 5,00
                  </p>
                  <span className="text-slate-600">pagamento único</span>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-800 font-medium">Traduções ilimitadas</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-800 font-medium">Válido por 3 meses</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-800 font-medium">Processamento prioritário</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-800 font-medium">Suporte premium</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-800 font-medium">Sem renovação automática</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Instruções de Pagamento */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="border-2 border-slate-200 shadow-xl">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-purple-50 border-b">
              <CardTitle className="text-2xl">Como fazer o upgrade</CardTitle>
            </CardHeader>
            <CardContent className="pt-6 space-y-6">
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    1
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 mb-1">Copie a chave PIX</p>
                    <p className="text-sm text-slate-600">Use a chave abaixo para fazer o pagamento</p>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-6 border-2 border-slate-200">
                  <p className="text-sm text-slate-600 mb-2 font-medium">Chave PIX:</p>
                  <div className="flex items-center gap-3">
                    <code className="flex-1 bg-white px-4 py-3 rounded-lg border border-slate-300 font-mono text-sm break-all">
                      {PIX_KEY}
                    </code>
                    <Button
                      onClick={copyPixKey}
                      variant="outline"
                      className="flex-shrink-0"
                    >
                      {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    2
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 mb-1">Faça o pagamento de R$ 5,00</p>
                    <p className="text-sm text-slate-600">Use seu aplicativo de banco para pagar via PIX</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                    3
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800 mb-1">Aguarde a confirmação</p>
                    <p className="text-sm text-slate-600">
                      Seu acesso será liberado automaticamente em alguns minutos após a confirmação do pagamento
                    </p>
                  </div>
                </div>
              </div>

              <Alert className="border-2 border-green-200 bg-green-50">
                <Shield className="h-5 w-5 text-green-600" />
                <AlertDescription className="text-green-900">
                  <strong>Pagamento seguro:</strong> Após a confirmação do pagamento, você terá acesso imediato por 3 meses completos!
                </AlertDescription>
              </Alert>

              <Button
                onClick={handlePaymentConfirmation}
                className="w-full h-14 text-lg bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
              >
                <Check className="w-5 h-5 mr-2" />
                Já fiz o pagamento
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>