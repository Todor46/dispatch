import OrderForm from "./OrderForm";

export default function OrderPage() {
  return (
    <div className="min-h-screen bg-bg-primary p-6">
      <div className="max-w-lg mx-auto">
        <header className="mb-6">
          <h1 className="text-xl font-bold text-text-primary tracking-wide">
            DISPATCH
          </h1>
          <p className="text-text-secondary text-xs mt-1">
            New Order
          </p>
        </header>
        <OrderForm />
      </div>
    </div>
  );
}
