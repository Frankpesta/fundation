import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Shield, CreditCard, Smartphone, Building, Clock, DollarSign, Coins } from "lucide-react"

export function PaymentInfo() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Shield className="h-5 w-5 text-trust" />
          <span>Payment Information</span>
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Process */}
        <div>
          <h4 className="font-semibold mb-3 flex items-center space-x-2">
            <Clock className="h-4 w-4 text-primary" />
            <span>How It Works</span>
          </h4>
          <ol className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start space-x-2">
              <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                1
              </span>
              <span>Submit your donation form above</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                2
              </span>
              <span>Our team will contact you within 24 hours</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                3
              </span>
              <span>Receive secure payment instructions via email or phone</span>
            </li>
            <li className="flex items-start space-x-2">
              <span className="bg-primary text-primary-foreground rounded-full w-5 h-5 flex items-center justify-center text-xs font-medium flex-shrink-0 mt-0.5">
                4
              </span>
              <span>Complete your donation using your preferred method</span>
            </li>
          </ol>
        </div>

        {/* Payment Methods */}
        <div>
          <h4 className="font-semibold mb-3">Accepted Payment Methods</h4>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <CreditCard className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Credit/Debit Cards</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Building className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Bank Transfer</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Smartphone className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Mobile Money</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">PayPal</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <DollarSign className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">CashApp</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Coins className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Bitcoin (BTC)</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Coins className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">USDT</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Coins className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">Ethereum (ETH)</span>
            </div>
            <div className="flex items-center space-x-2 p-3 border rounded-lg">
              <Coins className="h-5 w-5 text-muted-foreground" />
              <span className="text-sm">BNB</span>
            </div>
          </div>
        </div>

        {/* Security */}
        <div className="p-4 bg-trust/5 rounded-lg border border-trust/20">
          <h4 className="font-semibold text-trust mb-2 flex items-center space-x-2">
            <Shield className="h-4 w-4" />
            <span>Security & Transparency</span>
          </h4>
          <ul className="text-sm text-muted-foreground space-y-1">
            <li>• All donations are processed through secure, encrypted channels</li>
            <li>• You will receive a tax-deductible receipt for your donation</li>
            <li>• 100% of your donation goes directly to our programs</li>
            <li>• Regular impact reports show how your money is being used</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="text-center p-4 bg-muted/30 rounded-lg">
          <p className="text-sm text-muted-foreground mb-2">Questions about donating?</p>
          <p className="text-sm">
            <strong>Call us:</strong> +1 (555) 123-4567
            <br />
            <strong>Email:</strong> donations@cainsfundation.com
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
