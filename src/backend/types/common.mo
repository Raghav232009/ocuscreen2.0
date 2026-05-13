// Cross-cutting shared types for OcuScreen+
module {
  public type UserId = Principal;
  public type Timestamp = Int; // nanoseconds from Time.now()
  public type ScreeningId = Nat;
  public type SessionId = Text; // unique batch session identifier
};
