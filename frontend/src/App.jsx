import Button from "./components/common/Button"
import Card from "./components/common/Card"
import UserDashboard from "./pages/user/Dashboard"

export default function App() {
  return (
    <>
    <section className="min-h-screen bg-emerald-50 flex flex-col items-center justify-center p-4">
    <div>
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md text-center">
        <h1 className="text-2xl font-bold text-emerald-600">
          Tailwind Berhasil! 🎉
        </h1>
        <p className="mt-2 text-gray-600">Website Pencegahan Stunting</p>
      </div>
    </div>
      <Button size="sm">Hi</Button>
      <Card hoverable='true'>
        sakdhsabdkjasnjdknsakdnka
      </Card>
      </section>
      <UserDashboard/>
      </>
  )
}