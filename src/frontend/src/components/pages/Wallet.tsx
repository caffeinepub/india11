import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle,
  Loader2,
  Minus,
  Plus,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { TRANSACTIONS, type Transaction } from "../../data/mockData";

interface WalletProps {
  balance: number;
  onBalanceChange: (delta: number) => void;
}

type UpiApp = "GPay" | "PhonePe" | "Paytm" | "BHIM";
type ModalType = "deposit" | "withdraw" | null;
type DepositStep = "form" | "processing" | "success";

const UPI_APPS: { id: UpiApp; label: string; emoji: string }[] = [
  { id: "GPay", label: "GPay", emoji: "🔵" },
  { id: "PhonePe", label: "PhonePe", emoji: "🟣" },
  { id: "Paytm", label: "Paytm", emoji: "🔷" },
  { id: "BHIM", label: "BHIM", emoji: "🇮🇳" },
];

function TransactionRow({ tx, index }: { tx: Transaction; index: number }) {
  const isCredit = tx.type === "deposit" || tx.type === "winnings";
  return (
    <div
      data-ocid={`wallet.transaction.item.${index + 1}`}
      className="flex items-center gap-3 py-3 border-b border-border/30 last:border-0"
    >
      <div
        className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
        style={{
          background: isCredit
            ? "oklch(0.68 0.18 155 / 0.15)"
            : "oklch(0.68 0.22 22 / 0.15)",
        }}
      >
        {isCredit ? (
          <ArrowDownLeft size={14} style={{ color: "oklch(0.68 0.18 155)" }} />
        ) : (
          <ArrowUpRight size={14} style={{ color: "oklch(0.68 0.22 22)" }} />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium truncate">{tx.description}</p>
        <p className="text-[10px] text-muted-foreground">{tx.date}</p>
      </div>
      <div className="text-right">
        <p
          className="text-sm font-bold"
          style={{
            color: isCredit ? "oklch(0.68 0.18 155)" : "oklch(0.75 0.20 22)",
          }}
        >
          {isCredit ? "+" : "-"}₹{Math.abs(tx.amount)}
        </p>
        <p
          className="text-[10px]"
          style={{
            color:
              tx.status === "Completed"
                ? "oklch(0.65 0.15 155)"
                : tx.status === "Pending"
                  ? "oklch(0.78 0.17 68)"
                  : "oklch(0.62 0.22 22)",
          }}
        >
          {tx.status}
        </p>
      </div>
    </div>
  );
}

export function Wallet({ balance, onBalanceChange }: WalletProps) {
  const [modal, setModal] = useState<ModalType>(null);
  const [amount, setAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [selectedApp, setSelectedApp] = useState<UpiApp | null>(null);
  const [depositStep, setDepositStep] = useState<DepositStep>("form");
  const [transactions, setTransactions] = useState<Transaction[]>(TRANSACTIONS);

  const openModal = (type: ModalType) => {
    setModal(type);
    setAmount("");
    setUpiId("");
    setSelectedApp(null);
    setDepositStep("form");
  };

  const closeModal = () => {
    setModal(null);
    setDepositStep("form");
  };

  const handleDeposit = async () => {
    const amt = Number(amount);
    if (!amt || amt < 10) {
      toast.error("Minimum deposit is ₹10");
      return;
    }
    if (!selectedApp) {
      toast.error("Please select a UPI app");
      return;
    }
    if (!upiId.trim()) {
      toast.error("Please enter your UPI ID");
      return;
    }

    setDepositStep("processing");
    await new Promise((r) => setTimeout(r, 2000));
    setDepositStep("success");
    onBalanceChange(amt);
    const newTx: Transaction = {
      id: `t${Date.now()}`,
      type: "deposit",
      amount: amt,
      status: "Completed",
      description: `Deposited via ${selectedApp}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setTransactions((prev) => [newTx, ...prev]);
    setTimeout(closeModal, 1500);
  };

  const handleWithdraw = () => {
    const amt = Number(amount);
    if (!amt || amt < 100) {
      toast.error("Minimum withdrawal is ₹100");
      return;
    }
    if (amt > balance) {
      toast.error("Insufficient balance");
      return;
    }
    if (!upiId.trim()) {
      toast.error("Please enter your UPI ID");
      return;
    }

    onBalanceChange(-amt);
    const newTx: Transaction = {
      id: `t${Date.now()}`,
      type: "withdrawal",
      amount: amt,
      status: "Pending",
      description: `Withdrawal to ${upiId}`,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
    setTransactions((prev) => [newTx, ...prev]);
    toast.success(`₹${amt} withdrawal initiated. Usually takes 2-3 hours.`);
    closeModal();
  };

  const QUICK_AMOUNTS = [100, 200, 500, 1000];

  return (
    <div className="pb-24 px-4">
      <div className="pt-4 mb-4">
        <h1 className="font-display font-bold text-xl">Wallet</h1>
        <p className="text-xs text-muted-foreground mt-0.5">
          Manage your funds
        </p>
      </div>

      {/* Balance Card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl p-5 mb-4 border gold-border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.15 0.04 68 / 0.5), oklch(0.12 0.022 265))",
        }}
      >
        <div
          className="absolute inset-0 opacity-5"
          style={{
            background:
              "radial-gradient(circle at 70% 50%, oklch(0.78 0.17 68), transparent 60%)",
          }}
        />
        <p className="text-xs text-muted-foreground mb-1">Total Balance</p>
        <p className="font-display text-4xl font-black text-gradient-gold mb-4">
          ₹{balance.toLocaleString()}
        </p>
        <div className="flex gap-3">
          <Button
            data-ocid="wallet.deposit.button"
            className="flex-1 bg-primary text-primary-foreground font-bold"
            onClick={() => openModal("deposit")}
          >
            <Plus size={16} className="mr-1" /> Add Money
          </Button>
          <Button
            data-ocid="wallet.withdraw.button"
            variant="outline"
            className="flex-1 border-border/50 font-bold"
            onClick={() => openModal("withdraw")}
          >
            <Minus size={16} className="mr-1" /> Withdraw
          </Button>
        </div>
      </motion.div>

      {/* Transactions */}
      <div className="glass-card rounded-2xl p-4">
        <h2 className="font-display font-semibold text-sm mb-3">
          Transactions
        </h2>
        {transactions.length === 0 ? (
          <div
            data-ocid="wallet.transactions.empty_state"
            className="text-center py-8 text-muted-foreground"
          >
            <p>No transactions yet</p>
          </div>
        ) : (
          <div>
            {transactions.map((tx, i) => (
              <TransactionRow key={tx.id} tx={tx} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Deposit Modal */}
      <Dialog
        open={modal === "deposit"}
        onOpenChange={(open) => !open && closeModal()}
      >
        <DialogContent
          data-ocid="wallet.deposit.dialog"
          className="max-w-sm mx-auto"
          style={{
            background: "oklch(0.12 0.022 265)",
            border: "1px solid oklch(0.22 0.028 265)",
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display">Add Money</DialogTitle>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {depositStep === "form" && (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4"
              >
                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">
                    Amount (₹)
                  </Label>
                  <Input
                    data-ocid="wallet.deposit.input"
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="text-lg font-bold"
                  />
                  <div className="flex gap-2 mt-2">
                    {QUICK_AMOUNTS.map((a) => (
                      <button
                        key={a}
                        type="button"
                        data-ocid="wallet.quick_amount.button"
                        onClick={() => setAmount(String(a))}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                          amount === String(a)
                            ? "border-primary bg-primary/15 text-primary"
                            : "border-border/50 text-muted-foreground hover:border-primary/30"
                        }`}
                      >
                        ₹{a}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">
                    Select UPI App
                  </Label>
                  <div className="grid grid-cols-4 gap-2">
                    {UPI_APPS.map((app) => (
                      <button
                        key={app.id}
                        type="button"
                        data-ocid="wallet.upi_app.button"
                        onClick={() => setSelectedApp(app.id)}
                        className={`flex flex-col items-center gap-1 p-2.5 rounded-xl border transition-all ${
                          selectedApp === app.id
                            ? "border-primary bg-primary/10"
                            : "border-border/40 bg-accent/20 hover:border-primary/30"
                        }`}
                      >
                        <span className="text-xl">{app.emoji}</span>
                        <span className="text-[10px] font-semibold">
                          {app.label}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">
                    UPI ID
                  </Label>
                  <Input
                    data-ocid="wallet.upi_id.input"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                  />
                </div>

                <div className="flex gap-2">
                  <Button
                    data-ocid="wallet.deposit.cancel_button"
                    variant="outline"
                    className="flex-1 border-border/50"
                    onClick={closeModal}
                  >
                    Cancel
                  </Button>
                  <Button
                    data-ocid="wallet.deposit.submit_button"
                    className="flex-1 bg-primary text-primary-foreground font-bold"
                    onClick={handleDeposit}
                  >
                    Pay Now
                  </Button>
                </div>
              </motion.div>
            )}

            {depositStep === "processing" && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                data-ocid="wallet.deposit.loading_state"
                className="flex flex-col items-center justify-center py-8 gap-4"
              >
                <Loader2 size={40} className="animate-spin text-primary" />
                <p className="font-semibold">Processing Payment...</p>
                <p className="text-xs text-muted-foreground">
                  Please wait, do not close this window
                </p>
              </motion.div>
            )}

            {depositStep === "success" && (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                data-ocid="wallet.deposit.success_state"
                className="flex flex-col items-center justify-center py-8 gap-3"
              >
                <CheckCircle
                  size={48}
                  style={{ color: "oklch(0.68 0.18 155)" }}
                />
                <p className="font-display font-bold text-lg">
                  Payment Successful!
                </p>
                <p className="text-muted-foreground text-sm">
                  ₹{amount} added to your wallet
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>

      {/* Withdraw Modal */}
      <Dialog
        open={modal === "withdraw"}
        onOpenChange={(open) => !open && closeModal()}
      >
        <DialogContent
          data-ocid="wallet.withdraw.dialog"
          className="max-w-sm mx-auto"
          style={{
            background: "oklch(0.12 0.022 265)",
            border: "1px solid oklch(0.22 0.028 265)",
          }}
        >
          <DialogHeader>
            <DialogTitle className="font-display">Withdraw Money</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="bg-accent/30 rounded-xl p-3 text-center border border-border/50">
              <p className="text-xs text-muted-foreground">Available Balance</p>
              <p className="font-display font-bold text-xl text-gradient-gold">
                ₹{balance.toLocaleString()}
              </p>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">
                Withdrawal Amount (₹)
              </Label>
              <Input
                data-ocid="wallet.withdraw.input"
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Min. ₹100"
                className="text-lg font-bold"
              />
              <div className="flex gap-2 mt-2">
                {[100, 200, 500].map((a) => (
                  <button
                    key={a}
                    type="button"
                    onClick={() => setAmount(String(a))}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      amount === String(a)
                        ? "border-primary bg-primary/15 text-primary"
                        : "border-border/50 text-muted-foreground hover:border-primary/30"
                    }`}
                  >
                    ₹{a}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground mb-2 block">
                UPI ID / Bank Details
              </Label>
              <Input
                data-ocid="wallet.withdraw.upi_input"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                placeholder="yourname@upi or Account Number"
              />
            </div>
            <div className="flex gap-2">
              <Button
                data-ocid="wallet.withdraw.cancel_button"
                variant="outline"
                className="flex-1 border-border/50"
                onClick={closeModal}
              >
                Cancel
              </Button>
              <Button
                data-ocid="wallet.withdraw.submit_button"
                className="flex-1 font-bold"
                style={{ background: "oklch(0.68 0.22 22)", color: "white" }}
                onClick={handleWithdraw}
              >
                Withdraw
              </Button>
            </div>
            <p className="text-[10px] text-muted-foreground text-center">
              Withdrawals are processed within 2–3 business hours via IMPS/NEFT.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
