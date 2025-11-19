import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, Lock, CheckCircle2, Loader2, Sparkles } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const paymentSchema = z.object({
  name: z.string().min(2, "Name is required"),
  cardNumber: z.string().regex(/^\d{4}\s?\d{4}\s?\d{4}\s?\d{4}$/, "Invalid card number"),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, "Invalid expiry (MM/YY)"),
  cvc: z.string().regex(/^\d{3,4}$/, "Invalid CVC"),
  zip: z.string().min(5, "Invalid ZIP code"),
});

type PaymentFormValues = z.infer<typeof paymentSchema>;

interface PaymentDialogProps {
  trigger?: React.ReactNode;
  planName?: string;
  price?: string;
}

export function PaymentDialog({ trigger, planName = "Pro Plan", price = "$10.99" }: PaymentDialogProps) {
  const [open, setOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isTrialProcessing, setIsTrialProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const { toast } = useToast();

  // Re-implementing useForm with simple configuration to debug
  const form = useForm<PaymentFormValues>({
    resolver: zodResolver(paymentSchema),
    defaultValues: {
      name: "",
      cardNumber: "",
      expiry: "",
      cvc: "",
      zip: "",
    },
  });

  const onSubmit = async (data: PaymentFormValues) => {
    setIsProcessing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));
    
    setIsProcessing(false);
    setSuccessMessage(`You have successfully upgraded to ${planName}.`);
    setIsSuccess(true);
    toast({
      title: "Payment Successful",
      description: `You have successfully upgraded to ${planName}.`,
    });

    setTimeout(() => {
      setOpen(false);
      setIsSuccess(false);
      form.reset();
    }, 2000);
  };

  const handleStartTrial = async () => {
    setIsTrialProcessing(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsTrialProcessing(false);
    setSuccessMessage("Your 24-hour free trial has started!");
    setIsSuccess(true);
    toast({
      title: "Trial Started",
      description: "Enjoy your 24-hour free trial of Pro features.",
    });

    setTimeout(() => {
      setOpen(false);
      setIsSuccess(false);
    }, 2000);
  };

  const formatCardNumber = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    val = val.replace(/(\d{4})(?=\d)/g, '$1 ');
    // e.target.value = val; // Don't manually set value, let react-hook-form handle it via onChange
    form.setValue("cardNumber", val);
  };

  const formatExpiry = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) {
      val = val.substring(0, 2) + '/' + val.substring(2, 4);
    }
    // e.target.value = val;
    form.setValue("expiry", val);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || <Button>Upgrade to {planName}</Button>}
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Upgrade to {planName}</DialogTitle>
          <DialogDescription>
            Unlock premium features for just {price}/month.
          </DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4">
            <div className="rounded-full bg-green-100 p-3">
              <CheckCircle2 className="h-12 w-12 text-green-600" />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-semibold">Confirmed!</h3>
              <p className="text-muted-foreground">{successMessage}</p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Free Trial Option */}
            <div className="bg-secondary/30 p-4 rounded-lg border border-primary/10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-primary" />
                  <span className="font-semibold text-sm">Try before you buy</span>
                </div>
                <span className="text-xs font-bold bg-primary/10 text-primary px-2 py-0.5 rounded-full">Free</span>
              </div>
              <p className="text-xs text-muted-foreground mb-3">
                Get full access to all Pro features for 24 hours. No credit card required.
              </p>
              <Button 
                variant="outline" 
                className="w-full h-9 text-sm" 
                onClick={handleStartTrial}
                disabled={isTrialProcessing || isProcessing}
              >
                {isTrialProcessing ? (
                  <>
                    <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                    Starting Trial...
                  </>
                ) : (
                  "Start 24-Hour Free Trial"
                )}
              </Button>
            </div>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or subscribe now
                </span>
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Cardholder Name</FormLabel>
                      <FormControl>
                        <Input placeholder="John Doe" {...field} data-testid="input-cardholder" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="cardNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Card Number</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <CreditCard className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                          <Input 
                            placeholder="0000 0000 0000 0000" 
                            className="pl-9" 
                            {...field} 
                            onChange={(e) => {
                              field.onChange(e); // Call the original onChange
                              formatCardNumber(e); // Then our formatter
                            }}
                            maxLength={19}
                            data-testid="input-card-number"
                          />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="expiry"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Expiry Date</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="MM/YY" 
                            {...field} 
                            onChange={(e) => {
                              field.onChange(e);
                              formatExpiry(e);
                            }}
                            maxLength={5}
                            data-testid="input-expiry"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="cvc"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>CVC</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                            <Input 
                              placeholder="123" 
                              className="pl-9" 
                              {...field} 
                              type="password" 
                              maxLength={4}
                              data-testid="input-cvc"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                    control={form.control}
                    name="zip"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>ZIP / Postal Code</FormLabel>
                        <FormControl>
                          <Input placeholder="12345" {...field} maxLength={10} data-testid="input-zip" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                <div className="pt-4">
                  <Button type="submit" className="w-full bg-[#635bff] hover:bg-[#4e45e5] text-white" disabled={isProcessing || isTrialProcessing} data-testid="button-pay">
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      `Pay ${price}`
                    )}
                  </Button>
                  <div className="flex items-center justify-center gap-2 mt-4">
                    <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                      <Lock className="h-3 w-3" /> Powered by <span className="font-bold text-[#635bff]">Stripe</span>
                    </p>
                  </div>
                </div>
              </form>
            </Form>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
