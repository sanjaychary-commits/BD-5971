enum Status {
  SUCCESS,
  ERROR,
  LOADING
}

let currentStatus: Status = Status.SUCCESS;

console.log(currentStatus); // 0



enum Role {
  ADMIN = "ADMIN",
  USER = "USER",
  GUEST = "GUEST"
}

let userRole: Role = Role.ADMIN;



enum PaymentStatus {
  PAID,
  PENDING,
  FAILED
}

function checkPayment(status: PaymentStatus): void {
  if (status === PaymentStatus.PAID) {
    console.log("Payment Done");
  }
}
