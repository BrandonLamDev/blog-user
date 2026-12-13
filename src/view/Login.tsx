import { Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import { useIntl } from "react-intl";
import { useSearchParams } from "react-router-dom";
import { useLogin } from "../api";
import { FormCard, Link, PageTitle, PasswordField } from "../components";
import { getFieldError, getFormError } from "../util/errors";
import { isValidEmail } from "../util/validation";

type LoginErrors = Partial<Record<"email" | "password", string>>;

export const Login = () => {
    const intl = useIntl();
    const [searchParams] = useSearchParams();
    const login = useLogin();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [errors, setErrors] = useState<LoginErrors>({});

    const registerPath = `/register${searchParams.get("next") ? `?next=${encodeURIComponent(searchParams.get("next") ?? "")}` : ""}`;

    const validate = (): LoginErrors => {
        const result: LoginErrors = {};
        if (!isValidEmail(email.trim())) {
            result.email = intl.formatMessage({ id: "validation_email" });
        }
        if (!password) {
            result.password = intl.formatMessage({ id: "validation_required" });
        }
        return result;
    };

    // RequireGuest redirects to ?next= as soon as the session is set.
    const handleSubmit = () => {
        const found = validate();
        setErrors(found);
        if (Object.keys(found).length === 0) {
            login.mutate({ email: email.trim(), password });
        }
    };

    const fieldError = (field: keyof LoginErrors) =>
        errors[field] ?? getFieldError(intl, login.error, field);

    return (
        <>
            <PageTitle title={intl.formatMessage({ id: "login_title" })} />
            <FormCard
                narrow
                title={intl.formatMessage({ id: "login_title" })}
                error={getFormError(intl, login.error, ["email", "password"])}
                onSubmit={handleSubmit}
                footer={
                    <Typography variant="body2">
                        {intl.formatMessage({ id: "login_no_account" })}{" "}
                        <Link to={registerPath}>
                            {intl.formatMessage({ id: "register_title" })}
                        </Link>
                    </Typography>
                }
            >
                <TextField
                    label={intl.formatMessage({ id: "field_email" })}
                    type="email"
                    autoComplete="email"
                    autoFocus
                    required
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    error={Boolean(fieldError("email"))}
                    helperText={fieldError("email")}
                />
                <PasswordField
                    label={intl.formatMessage({ id: "field_password" })}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    error={Boolean(fieldError("password"))}
                    helperText={fieldError("password")}
                />
                <Button type="submit" variant="contained" size="large" loading={login.isPending}>
                    {intl.formatMessage({ id: "login_submit" })}
                </Button>
            </FormCard>
        </>
    );
};
