let balance = 5000;
let pin = 1234;
let attempts = 3;
let userPin;
let choice;

let withdrawCount = 0;
let depositCount = 0;
const maxWithdrawals = 3;
const maxDeposits = 3;

for (let i = 0; i < attempts; i++) {
    userPin = parseInt(prompt("Enter your 4-digit PIN:"));
    if (userPin === pin) {
        alert("PIN accepted! Welcome to the ATM.");

        do {
            choice = parseInt(prompt(
                "ATM Menu:\n1. Check Balance\n2. Withdraw Money\n3. Deposit Money\n4. Exit\n\nEnter your choice:"
            ));

            switch (choice) {
                case 1: 
                    alert("Your current balance is: " + balance);
                    break;

                case 2: 
                    if (withdrawCount >= maxWithdrawals) {
                        alert("Transaction denied! Daily withdrawal limit reached.");
                        break;
                    }

                    let withdraw = parseInt(prompt("Enter amount to withdraw:"));

                    if (withdraw < 500) {
                        alert("Transaction denied! Minimum withdrawal amount is 500.");
                    } else if (withdraw % 500 !== 0) {
                        alert("Transaction denied! Please enter amount in multiples of 500.");
                    } else if (withdraw > balance) {
                        alert("Transaction denied! Insufficient balance.");
                    } else {
                        balance -= withdraw;
                        withdrawCount++;
                        alert("Withdrawal successful! Amount: " + withdraw +
                            "\nRemaining balance: " + balance);
                    }
                    break;

                case 3: 
                    if (depositCount >= maxDeposits) {
                        alert("Transaction denied! Daily deposit limit reached.");
                        break;
                    }

                    let deposit = parseInt(prompt("Enter amount to deposit:"));
                    if (deposit <= 0) {
                        alert("Invalid transaction! Deposit amount must be greater than zero.");
                    } else if (deposit % 100 !== 0) {
                        alert("Transaction denied! Please deposit in multiples of 100.");
                    } else {
                        balance += deposit;
                        depositCount++;
                        alert("Deposit successful! Amount: " + deposit +
                            "\nNew balance: " + balance);
                    }
                    break;

                case 4:
                    alert("Thank you for using the ATM!");
                    break;

                default:
                    alert("Invalid choice. Please try again.");
            }
        } while (choice !== 4);

        break;
    } else {
        alert("Incorrect PIN. Attempts left: " + (attempts - i - 1));
    }

    if (i === attempts - 1) {
        alert("Too many wrong attempts. Your card is blocked.");
    }
}
