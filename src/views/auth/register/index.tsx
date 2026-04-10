import Link from "next/link";
import styles from "./register.module.scss"
import { useRouter } from "next/router";
import { useState } from "react";

const halamanRegister = () => {
    const [isLoading, setIsLoading] = useState(false);
    const { push } = useRouter();
    const [error, setError] = useState("");
    
    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        
        setError("")
        setIsLoading(true);
        const form = event.currentTarget;
        const formData = new FormData(form);
        const email = formData.get("email") as string;
        const fullname = formData.get("fullname") as string;
        const password = formData.get("password") as string;

        try {
            const response = await fetch("/api/auth/register", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ email, fullname, password }),
            });

            if (response.status === 200) {
                form.reset();
                setIsLoading(false);
                push("/auth/login");
            } else {
                setIsLoading(false);
                setError(
                    response.status === 400 ? "Email already exists" : "An error occurred",
                );
            }
        } catch (err) {
            setIsLoading(false);
            setError("Gagal menghubungi server");
        }
    };

    return (
        <div className={styles.register}>
            {error && <p className={styles.register__error}>{error}</p>}
            <h1 className={styles.register__title}>Halaman Register</h1>

            <div className={styles.register__form}>
                <form onSubmit={handleSubmit}>
                    <div className={styles.register__form__item}>
                        <label htmlFor="email" className={styles.register__form__item__label}>
                            Email
                        </label>
                        <input type="email"
                            id="email" name="email" placeholder="Email" required
                            className={styles.register__form__item__input}
                        />
                    </div>

                    <div className={styles.register__form__item}>
                        <label
                            htmlFor="fullname"
                            className={styles.register__form__item__label}
                        >
                            Fullname
                        </label>
                        <input
                            type="text"
                            id="fullname"
                            name="fullname"
                            placeholder="Fullname"
                            className={styles.register__form__item__input}
                        />
                    </div>

                    <div className={styles.register__form__item}>
                        <label
                            htmlFor="password"
                            className={styles.register__form__item__label}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Password"
                            className={styles.register__form__item__input}
                            required
                            minLength={6}
                        />
                    </div>

                    <button type="submit" className={styles.register__form__item__button}
                    disabled={isLoading}>
                        {isLoading? "Loading" : "Register"}
                    </button>

                    <Link href="/auth/login">Ke Halaman Login</Link>
                </form>
            </div>

        </div>
    )
}

export default halamanRegister;