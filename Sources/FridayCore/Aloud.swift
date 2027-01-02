/// What the voice says for words that are made to be read. The pill and History show "@quiet_otter", and you hear "quiet underscore otter".
public enum Aloud {
    public static func words(_ written: String) -> String {
        written.replacing(#/[\p{L}\p{N}._%+\-]+@[\p{L}\p{N}\-]+(?:\.[\p{L}\p{N}\-]+)+/#) { String($0.output).replacing("@", with: " at ").replacing(".", with: " dot ").replacing("_", with: " underscore ") }
            .replacing(#/(^|[^\p{L}\p{N}_])@(?=[\p{L}\p{N}_])/#) { String($0.output.1) }
            .replacing(#/([\p{L}\p{N}])_+(?=[\p{L}\p{N}])/#) { "\($0.output.1) underscore " }
    }
}
