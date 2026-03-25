import Link from "next/link"

const Footer = () => {
  return (
    <div className="container mx-auto px-4">
        <div className="pt-20 pb-6 flex items-center justify-between sm:flex-row flex-col sm:gap-0 gap-4">
            <p>&copy; Copiright 2026</p>

            <div className="flex gap-4">
                <Link href={"#"}>Terms</Link>
                <Link href={"#"}>Privacy</Link>
                <Link href={"#"}>Cookies</Link>
            </div>
        </div>
    </div>
  )
}

export default Footer
