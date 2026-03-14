import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Bike, Briefcase, Car, Home } from "lucide-react";
import { useState } from "react";
import { VehicleCategory, VehicleType } from "../../backend.d";
import { useRegisterVehicle } from "../../hooks/useQueries";

interface VehicleRegistrationModalProps {
  open: boolean;
  onClose: () => void;
}

export function VehicleRegistrationModal({
  open,
  onClose,
}: VehicleRegistrationModalProps) {
  const [ownerName, setOwnerName] = useState("");
  const [contactNumber, setContactNumber] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [modelName, setModelName] = useState("");
  const [vehicleType, setVehicleType] = useState<VehicleType>(VehicleType.cab);
  const [category, setCategory] = useState<VehicleCategory>(
    VehicleCategory.privateVehicle,
  );
  const [errors, setErrors] = useState<Record<string, string>>({});

  const registerVehicle = useRegisterVehicle();

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!ownerName.trim()) newErrors.ownerName = "Owner name is required";
    if (!contactNumber.trim())
      newErrors.contactNumber = "Contact number is required";
    if (!vehicleNumber.trim())
      newErrors.vehicleNumber = "Vehicle number is required";
    if (!modelName.trim()) newErrors.modelName = "Model name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await registerVehicle.mutateAsync({
      ownerName: ownerName.trim(),
      contactNumber: contactNumber.trim(),
      vehicleType,
      category,
      vehicleNumber: vehicleNumber.trim().toUpperCase(),
      modelName: modelName.trim(),
    });
    handleClose();
  };

  const handleClose = () => {
    setOwnerName("");
    setContactNumber("");
    setVehicleNumber("");
    setModelName("");
    setVehicleType(VehicleType.cab);
    setCategory(VehicleCategory.privateVehicle);
    setErrors({});
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={(o) => !o && handleClose()}>
      <DialogContent
        data-ocid="vehicle.dialog"
        className="bg-card border-border/50 rounded-2xl max-w-md w-full p-6"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-xl font-bold">
            Register Vehicle
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            Add your vehicle to start accepting ride requests.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          {/* Vehicle Type */}
          <div>
            <Label className="text-sm font-medium mb-2 block">
              Vehicle Type
            </Label>
            <div
              data-ocid="vehicle.type_select"
              className="grid grid-cols-2 gap-2"
            >
              <button
                type="button"
                onClick={() => setVehicleType(VehicleType.cab)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all ${
                  vehicleType === VehicleType.cab
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/40 bg-secondary/20 text-muted-foreground hover:border-border"
                }`}
              >
                <Car className="w-4 h-4" />
                <div className="text-left">
                  <div className="font-semibold text-xs">Cab (4W)</div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => setVehicleType(VehicleType.bike)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all ${
                  vehicleType === VehicleType.bike
                    ? "border-chart-2 bg-chart-2/10 text-chart-2"
                    : "border-border/40 bg-secondary/20 text-muted-foreground hover:border-border"
                }`}
              >
                <Bike className="w-4 h-4" />
                <div className="text-left">
                  <div className="font-semibold text-xs">Bike (2W)</div>
                </div>
              </button>
            </div>
          </div>

          {/* Category */}
          <div>
            <Label className="text-sm font-medium mb-2 block">Category</Label>
            <div
              data-ocid="vehicle.category_select"
              className="grid grid-cols-2 gap-2"
            >
              <button
                type="button"
                onClick={() => setCategory(VehicleCategory.privateVehicle)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all ${
                  category === VehicleCategory.privateVehicle
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border/40 bg-secondary/20 text-muted-foreground hover:border-border"
                }`}
              >
                <Home className="w-4 h-4" />
                <div className="font-semibold text-xs">Private</div>
              </button>
              <button
                type="button"
                onClick={() => setCategory(VehicleCategory.commercial)}
                className={`flex items-center gap-2.5 p-3 rounded-xl border-2 transition-all ${
                  category === VehicleCategory.commercial
                    ? "border-chart-3 bg-chart-3/10 text-chart-3"
                    : "border-border/40 bg-secondary/20 text-muted-foreground hover:border-border"
                }`}
              >
                <Briefcase className="w-4 h-4" />
                <div className="font-semibold text-xs">Commercial</div>
              </button>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="ownerName" className="text-xs font-medium">
                Owner Name
              </Label>
              <Input
                id="ownerName"
                data-ocid="vehicle.owner_input"
                placeholder="Full name"
                value={ownerName}
                onChange={(e) => {
                  setOwnerName(e.target.value);
                  setErrors((p) => ({ ...p, ownerName: "" }));
                }}
                className={`mt-1 text-sm bg-secondary/30 border-border/50 h-9 ${errors.ownerName ? "border-destructive" : ""}`}
              />
              {errors.ownerName && (
                <p className="text-destructive text-xs mt-0.5">
                  {errors.ownerName}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="contactNumber" className="text-xs font-medium">
                Contact
              </Label>
              <Input
                id="contactNumber"
                data-ocid="vehicle.contact_input"
                type="tel"
                placeholder="+91 xxxxxx"
                value={contactNumber}
                onChange={(e) => {
                  setContactNumber(e.target.value);
                  setErrors((p) => ({ ...p, contactNumber: "" }));
                }}
                className={`mt-1 text-sm bg-secondary/30 border-border/50 h-9 ${errors.contactNumber ? "border-destructive" : ""}`}
              />
              {errors.contactNumber && (
                <p className="text-destructive text-xs mt-0.5">
                  {errors.contactNumber}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="vehicleNumber" className="text-xs font-medium">
                Vehicle No.
              </Label>
              <Input
                id="vehicleNumber"
                data-ocid="vehicle.number_input"
                placeholder="MH01AB1234"
                value={vehicleNumber}
                onChange={(e) => {
                  setVehicleNumber(e.target.value);
                  setErrors((p) => ({ ...p, vehicleNumber: "" }));
                }}
                className={`mt-1 text-sm bg-secondary/30 border-border/50 h-9 uppercase ${errors.vehicleNumber ? "border-destructive" : ""}`}
              />
              {errors.vehicleNumber && (
                <p className="text-destructive text-xs mt-0.5">
                  {errors.vehicleNumber}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="modelName" className="text-xs font-medium">
                Model Name
              </Label>
              <Input
                id="modelName"
                data-ocid="vehicle.model_input"
                placeholder="e.g. Honda Activa"
                value={modelName}
                onChange={(e) => {
                  setModelName(e.target.value);
                  setErrors((p) => ({ ...p, modelName: "" }));
                }}
                className={`mt-1 text-sm bg-secondary/30 border-border/50 h-9 ${errors.modelName ? "border-destructive" : ""}`}
              />
              {errors.modelName && (
                <p className="text-destructive text-xs mt-0.5">
                  {errors.modelName}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              data-ocid="vehicle.cancel_button"
              className="flex-1 border-border/50 text-muted-foreground hover:text-foreground h-10"
            >
              Cancel
            </Button>
            <Button
              data-ocid="vehicle.submit_button"
              type="submit"
              disabled={registerVehicle.isPending}
              className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 glow-sm font-bold h-10"
            >
              {registerVehicle.isPending ? (
                <span className="flex items-center gap-2">
                  <span className="w-3.5 h-3.5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Registering...
                </span>
              ) : (
                "Register Vehicle"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
