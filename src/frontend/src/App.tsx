import { Phone, MapPin, Clock, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import { useState } from 'react';

function App() {
  const [copied, setCopied] = useState(false);
  const phoneNumber = '9155376148';

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(phoneNumber);
      setCopied(true);
      toast.success('Phone number copied to clipboard!');
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error('Failed to copy phone number');
    }
  };

  const areasServed = ['Akshaya Nagar', 'BTM Layout', 'HSR', 'JP Nagar'];

  return (
    <div className="min-h-screen bg-background">
      <Toaster position="top-center" />
      
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="/assets/generated/sabs-kitchen-logo.dim_512x512.png" 
              alt="Sabs Kitchen Logo" 
              className="h-10 w-10 rounded-lg"
            />
            <div>
              <h1 className="text-xl font-bold tracking-tight">Sabs Kitchen</h1>
              <p className="text-xs text-muted-foreground">Home-style Tiffin Service</p>
            </div>
          </div>
          <Button asChild size="sm" className="hidden sm:flex">
            <a href={`tel:${phoneNumber}`}>
              <Phone className="mr-2 h-4 w-4" />
              Call Now
            </a>
          </Button>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/5 to-background" />
          <div className="container relative py-12 md:py-20">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
              <div className="space-y-6">
                <div className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary">
                  Fresh • Homemade • Delivered Daily
                </div>
                <h2 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
                  Delicious Home-Cooked Meals
                  <span className="block text-primary mt-2">Delivered to Your Door</span>
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl">
                  Experience authentic home-style cooking with Sabs Kitchen. We prepare fresh, nutritious tiffin meals daily and deliver them right to your doorstep across Bangalore.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="text-base">
                    <a href={`tel:${phoneNumber}`}>
                      <Phone className="mr-2 h-5 w-5" />
                      Call {phoneNumber}
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    onClick={handleCopyPhone}
                    className="text-base"
                  >
                    {copied ? (
                      <>
                        <Check className="mr-2 h-5 w-5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="mr-2 h-5 w-5" />
                        Copy Number
                      </>
                    )}
                  </Button>
                </div>
              </div>
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-accent/20 rounded-3xl blur-3xl" />
                <img 
                  src="/assets/generated/sabs-kitchen-hero.dim_1600x900.png" 
                  alt="Delicious home-cooked tiffin meals from Sabs Kitchen" 
                  className="relative rounded-2xl shadow-2xl w-full"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Simple, Transparent Pricing
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                All prices include delivery charges. No hidden fees, no surprises.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-2xl">Breakfast</CardTitle>
                  <CardDescription>Start your day right with a nutritious meal</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-4xl font-bold">₹4,000</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        ₹3,900 + ₹100 delivery (included)
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="mr-2">✓</span>
                        Fresh, hot breakfast delivered daily
                      </li>
                      <li className="flex items-center">
                        <span className="mr-2">✓</span>
                        Variety of traditional options
                      </li>
                      <li className="flex items-center">
                        <span className="mr-2">✓</span>
                        Delivery charges included
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 hover:border-primary/50 transition-colors">
                <CardHeader>
                  <CardTitle className="text-2xl">Lunch & Dinner</CardTitle>
                  <CardDescription>Complete meals for lunch or dinner</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-4xl font-bold">₹4,300</div>
                      <div className="text-sm text-muted-foreground mt-1">
                        ₹4,200 + ₹100 delivery (included)
                      </div>
                    </div>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="mr-2">✓</span>
                        Wholesome, balanced meals
                      </li>
                      <li className="flex items-center">
                        <span className="mr-2">✓</span>
                        Home-style cooking
                      </li>
                      <li className="flex items-center">
                        <span className="mr-2">✓</span>
                        Delivery charges included
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Service Details Section */}
        <section className="py-16 md:py-24 bg-muted/30">
          <div className="container">
            <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Areas We Serve</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {areasServed.map((area) => (
                      <li key={area} className="flex items-center text-sm">
                        <span className="mr-2 h-1.5 w-1.5 rounded-full bg-primary" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Clock className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Opening Hours</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="font-medium">Monday - Saturday</div>
                      <div className="text-sm text-muted-foreground">8:00 AM - 7:00 PM</div>
                    </div>
                    <div>
                      <div className="font-medium text-muted-foreground">Sunday</div>
                      <div className="text-sm text-muted-foreground">Closed</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle>Contact Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="text-sm text-muted-foreground mb-2">Phone Number</div>
                      <a 
                        href={`tel:${phoneNumber}`}
                        className="text-lg font-semibold hover:text-primary transition-colors"
                      >
                        {phoneNumber}
                      </a>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleCopyPhone}
                      className="w-full"
                    >
                      {copied ? (
                        <>
                          <Check className="mr-2 h-4 w-4" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="mr-2 h-4 w-4" />
                          Copy Number
                        </>
                      )}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Location Section */}
        <section className="py-16 md:py-24">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">
                Visit Our Kitchen
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Located in the heart of Akshaya Nagar, we prepare fresh meals daily with love and care.
              </p>
              <Card className="text-left">
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <div>Sabs Kitchen</div>
                      <div className="text-base font-normal text-muted-foreground mt-1">
                        SNN Raj Serenity, Akshaya Nagar, Bangalore
                      </div>
                    </div>
                  </CardTitle>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Ready to Enjoy Home-Cooked Meals?
              </h2>
              <p className="text-lg opacity-90">
                Call us today to start your tiffin service subscription
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild 
                  size="lg" 
                  variant="secondary"
                  className="text-base"
                >
                  <a href={`tel:${phoneNumber}`}>
                    <Phone className="mr-2 h-5 w-5" />
                    Call {phoneNumber}
                  </a>
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  onClick={handleCopyPhone}
                  className="text-base bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                >
                  {copied ? (
                    <>
                      <Check className="mr-2 h-5 w-5" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="mr-2 h-5 w-5" />
                      Copy Number
                    </>
                  )}
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t py-8 md:py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/generated/sabs-kitchen-logo.dim_512x512.png" 
                alt="Sabs Kitchen Logo" 
                className="h-8 w-8 rounded-lg"
              />
              <div className="text-sm">
                <div className="font-semibold">Sabs Kitchen</div>
                <div className="text-muted-foreground">Home-style Tiffin Service</div>
              </div>
            </div>
            <div className="text-sm text-muted-foreground text-center md:text-right">
              <p>© 2026. Built with ❤️ using <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="hover:text-foreground transition-colors underline">caffeine.ai</a></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
