# 1Password Pulumi Integration Bug Reproduction

This repository demonstrates a bug in the 1Password Pulumi integration where secrets are incorrectly detected as changed on every `pulumi up` execution, even when no modifications have been made.

## Problem

When using the 1Password Pulumi provider, secrets appear as "changed" on every update cycle, creating false positives that can be problematic in production environments.

## Setup Instructions

### 1. Install mise

```bash
curl https://mise.run | sh
```

### 2. Configure 1Password Settings

Edit `mise.toml` and set the following variables:
- `OP_ACCOUNT`: Your 1Password account name
- `VAULT_UUID`: The UUID of your vault (not the name!)

To get the vault UUID:
1. Access a secret in your vault
2. Copy the share link
3. Extract the value after `v=` in the URL query parameters

### 3. Activate mise and install dependencies

```bash
mise activate && mise install
```

### 4. Verify environment variables

```bash
echo $OP_ACCOUNT  # Should display your 1Password account
```

### 5. Install Node.js dependencies

```bash
pnpm install
```

## Reproducing the Bug

### Step 1: Initial Pulumi Update

Run the first Pulumi update:

```bash
pulumi up
```

This will prompt you to create a secret for the first time. Confirm by selecting "yes".

![First Pulumi Update - Step 1](./images/pulumi-update-first-1.png)
![First Pulumi Update - Step 2](./images/pulumi-update-first-2.png)
![First Pulumi Update - Step 3](./images/pulumi-update-first-3.png)

### Step 2: Subsequent Pulumi Update (Bug Demonstration)

Run Pulumi update again **without making any changes**:

```bash
pulumi up
```

The system will incorrectly detect the secret as changed and prompt for confirmation, even though nothing was modified.

![Second Pulumi Update - Bug Demonstration](./images/pulumi-update-second-1.png)

## Impact

This bug creates significant issues in production environments:

- **False positives**: Every deployment shows secrets as "changed"
- **Security concerns**: Uncertainty about why secrets appear modified
- **Risk of overwriting**: Potential for accidentally overwriting legitimate secrets
- **Deployment confidence**: Teams lose trust in the deployment process when changes are incorrectly reported
