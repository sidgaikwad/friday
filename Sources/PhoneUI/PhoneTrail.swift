import ListUI
import PhoneKit
import StarUI

extension Phone {
    /// Several things from one wish, small enough for the pill.
    var trail: Trail? { list.flatMap { Trail($0) } }
}
