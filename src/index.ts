import process from "node:process";
import * as onepassword from "@1password/pulumi-onepassword";

const vaultUUID = process.env.VAULT_UUID;
if (!vaultUUID) {
	console.error(
		"Please set OP_ACCOUNT and VAULT_UUID in mise.toml and run `mise activate`",
	);
	process.exit(1);
}

const secret = new onepassword.Item("test-secret-for-bug-repro", {
	category: "login",
	title: "Test Secret Item For 1Password Pulumi Integration Bug Reproduction",
	vault: vaultUUID,
	sections: [
		{
			label: "",
			fields: [
				{
					label: "username",
					type: "STRING",
					value: "test-user",
				},
				{
					label: "password",
					type: "CONCEALED",
					value: "test-password-123",
				},
			],
		},
	],
});

export { secret };
