export default function Footer(){
    return(
        <footer className="border-t border-(--border-color) px-6 py-8 font-poppins md:px-10">
            <div className="flex w-full flex-col justify-between gap-6 md:flex-row">
                <div className="flex flex-col gap-6 font-medium md:flex-row md:gap-12">
                    <div className="flex gap-5">
                        <a className="text-neutral-700" href="/">Home</a>
                        <a className="text-neutral-700" href="/cursed">Cursed Msg</a>
                        <a className="text-neutral-700" href="/farm">Farm</a>
                        <a className="text-neutral-700" href="/account">Account</a>
                    </div>
                    <div className="flex gap-5">
                        <a
                            href="/register"
                            className="text-black underline underline-offset-4">
                            Register
                        </a>
                        <a
                            href="/login"
                            className="text-neutral-700">
                            Login
                        </a>
                    </div>
                </div>
                <a href="/" className="self-start text-lg font-semibold uppercase">Egg</a>
            </div>
        </footer>
    )
}