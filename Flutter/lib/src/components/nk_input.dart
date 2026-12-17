import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKInputSize { sm, md, lg }

class NKInput extends StatefulWidget {
  final String value;
  final NKInputSize size;
  final String? placeholder;
  final bool disabled;
  final bool readonly;
  final bool clearable;
  final String? error;
  final String? label;
  final IconData? prefixIcon;
  final IconData? suffixIcon;
  final int? maxLength;
  final ValueChanged<String>? onChanged;
  final TextInputType? keyboardType;
  final bool obscureText;
  final Widget? suffix;

  const NKInput({
    super.key,
    this.value = '',
    this.size = NKInputSize.md,
    this.placeholder,
    this.disabled = false,
    this.readonly = false,
    this.clearable = false,
    this.error,
    this.label,
    this.prefixIcon,
    this.suffixIcon,
    this.maxLength,
    this.onChanged,
    this.keyboardType,
    this.obscureText = false,
    this.suffix,
  });

  @override
  State<NKInput> createState() => _NKInputState();
}

class _NKInputState extends State<NKInput> {
  late TextEditingController _controller;
  late FocusNode _focusNode;

  @override
  void initState() {
    super.initState();
    _controller = TextEditingController(text: widget.value);
    _focusNode = FocusNode();
    _focusNode.addListener(_onFocusChange);
  }

  @override
  void didUpdateWidget(NKInput oldWidget) {
    super.didUpdateWidget(oldWidget);
    if (widget.value != oldWidget.value && widget.value != _controller.text) {
      _controller.text = widget.value;
    }
  }

  @override
  void dispose() {
    _focusNode.removeListener(_onFocusChange);
    _focusNode.dispose();
    _controller.dispose();
    super.dispose();
  }

  void _onFocusChange() {
    if (mounted) setState(() {});
  }

  void _handleChanged(String value) {
    setState(() {});
    widget.onChanged?.call(value);
  }

  void _handleClear() {
    _controller.clear();
    _handleChanged('');
    _focusNode.requestFocus();
  }

  Color _borderColor(NKPalette palette) {
    if (widget.error != null && widget.error!.isNotEmpty) return palette.error;
    if (_focusNode.hasFocus) return palette.primary;
    return palette.neutral300;
  }

  @override
  Widget build(BuildContext context) {
    final palette = NKPalette.of(context);
    final sizeMap = {
      NKInputSize.sm: (h: 30.0, fs: NKTypography.fontSizeSm, px: 10.0),
      NKInputSize.md: (h: 38.0, fs: NKTypography.fontSizeBase, px: 12.0),
      NKInputSize.lg: (h: 46.0, fs: NKTypography.fontSizeLg, px: 16.0),
    };
    final dim = sizeMap[widget.size]!;
    final hasError = widget.error != null && widget.error!.isNotEmpty;
    final hasClear = widget.clearable && _controller.text.isNotEmpty && !widget.disabled;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      mainAxisSize: MainAxisSize.min,
      children: [
        if (widget.label != null)
          Padding(
            padding: const EdgeInsets.only(bottom: NKSpacing.xs),
            child: Text(
              widget.label!,
              style: TextStyle(
                fontSize: NKTypography.fontSizeSm,
                color: palette.neutral700,
                fontWeight: FontWeight.w500,
              ),
            ),
          ),
        AnimatedContainer(
          duration: const Duration(milliseconds: 150),
          height: dim.h,
          decoration: BoxDecoration(
            border: Border.all(color: _borderColor(palette), width: 1),
            borderRadius: BorderRadius.circular(NKRadius.md),
            color: widget.disabled ? palette.neutral100 : palette.neutral0,
            boxShadow: _focusNode.hasFocus
                ? [
                    BoxShadow(
                      color: (hasError ? palette.error : palette.primary).withValues(alpha: 0.14),
                      blurRadius: 0,
                      spreadRadius: 3,
                    ),
                  ]
                : null,
          ),
          child: Row(
            children: [
              if (widget.prefixIcon != null)
                Padding(
                  padding: const EdgeInsets.only(left: 8),
                  child: Icon(widget.prefixIcon, size: 16, color: palette.neutral500),
                ),
              Expanded(
                child: Padding(
                  padding: EdgeInsets.symmetric(horizontal: dim.px),
                  child: TextField(
                    controller: _controller,
                    focusNode: _focusNode,
                    enabled: !widget.disabled,
                    readOnly: widget.readonly,
                    maxLength: widget.maxLength,
                    obscureText: widget.obscureText,
                    keyboardType: widget.keyboardType,
                    decoration: InputDecoration(
                      hintText: widget.placeholder,
                      hintStyle: TextStyle(
                        fontSize: dim.fs,
                        color: palette.neutral400,
                      ),
                      border: InputBorder.none,
                      isDense: true,
                      contentPadding: EdgeInsets.zero,
                      counterText: '',
                    ),
                    style: TextStyle(
                      fontSize: dim.fs,
                      color: widget.disabled ? palette.neutral500 : palette.neutral900,
                    ),
                    onChanged: _handleChanged,
                  ),
                ),
              ),
              if (hasClear)
                Semantics(
                  button: true,
                  label: '清空',
                  child: GestureDetector(
                    onTap: _handleClear,
                    child: Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 8),
                      child: Icon(Icons.close, size: 14, color: palette.neutral400),
                    ),
                  ),
                )
              else if (widget.suffixIcon != null)
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: Icon(widget.suffixIcon, size: 16, color: palette.neutral400),
                ),
              if (widget.suffix != null)
                Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: widget.suffix,
                ),
            ],
          ),
        ),
        if (hasError)
          Padding(
            padding: const EdgeInsets.only(top: NKSpacing.xs),
            child: Text(
              widget.error!,
              style: TextStyle(
                fontSize: NKTypography.fontSizeXs,
                color: palette.error,
              ),
            ),
          ),
      ],
    );
  }
}
