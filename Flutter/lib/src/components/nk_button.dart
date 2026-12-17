import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKButtonType { primary, success, warning, danger, neutral, accent }
enum NKButtonVariant { solid, outline, ghost, text }
enum NKButtonSize { sm, md, lg }

class NKButton extends StatelessWidget {
  final NKButtonType type;
  final NKButtonVariant variant;
  final NKButtonSize size;
  final bool loading;
  final bool disabled;
  final bool round;
  final bool block;
  final Widget child;
  final VoidCallback? onPressed;

  const NKButton({
    super.key,
    this.type = NKButtonType.primary,
    this.variant = NKButtonVariant.solid,
    this.size = NKButtonSize.md,
    this.loading = false,
    this.disabled = false,
    this.round = false,
    this.block = false,
    required this.child,
    this.onPressed,
  });

  Color _typeColor(NKButtonType type, NKPalette palette) {
    switch (type) {
      case NKButtonType.primary:
        return palette.primary;
      case NKButtonType.success:
        return palette.success;
      case NKButtonType.warning:
        return palette.warning;
      case NKButtonType.danger:
        return palette.error;
      case NKButtonType.neutral:
        return palette.neutral800;
      case NKButtonType.accent:
        return palette.accent;
    }
  }

  Color _onColor(NKButtonType type, NKPalette palette) {
    switch (type) {
      case NKButtonType.primary:
        return palette.onPrimary;
      case NKButtonType.success:
        return palette.onSuccess;
      case NKButtonType.warning:
        return palette.onWarning;
      case NKButtonType.danger:
        return palette.onError;
      case NKButtonType.neutral:
        return palette.brightness == Brightness.dark ? palette.onPrimary : Colors.white;
      case NKButtonType.accent:
        return palette.onAccent;
    }
  }

  @override
  Widget build(BuildContext context) {
    final palette = NKPalette.of(context);
    final sizeMap = {
      NKButtonSize.sm: (h: 28.0, fs: NKTypography.fontSizeSm, px: 12.0),
      NKButtonSize.md: (h: 36.0, fs: NKTypography.fontSizeBase, px: 16.0),
      NKButtonSize.lg: (h: 44.0, fs: NKTypography.fontSizeLg, px: 24.0),
    };
    final dim = sizeMap[size]!;

    final typeColor = _typeColor(type, palette);
    final onColor = _onColor(type, palette);
    final isSolid = variant == NKButtonVariant.solid;
    final textColor = isSolid ? onColor : typeColor;
    final bgColor = isSolid ? typeColor : Colors.transparent;
    final borderColor = variant == NKButtonVariant.outline ? typeColor : Colors.transparent;
    final effectiveDisabled = disabled || loading;

    return Semantics(
      button: true,
      enabled: !effectiveDisabled,
      child: SizedBox(
        width: block ? double.infinity : null,
        height: dim.h,
        child: ElevatedButton(
          onPressed: effectiveDisabled ? null : onPressed,
          style: ElevatedButton.styleFrom(
            backgroundColor: bgColor,
            foregroundColor: textColor,
            overlayColor: typeColor.withValues(alpha: 0.08),
            disabledBackgroundColor: bgColor.withValues(alpha: 0.38),
            disabledForegroundColor: textColor.withValues(alpha: 0.38),
            side: borderColor != Colors.transparent ? BorderSide(color: borderColor) : BorderSide.none,
            shape: RoundedRectangleBorder(
              borderRadius: BorderRadius.circular(round ? NKRadius.full : NKRadius.md),
            ),
            padding: EdgeInsets.symmetric(horizontal: variant == NKButtonVariant.text ? 4 : dim.px),
            minimumSize: Size(block ? double.infinity : 0, dim.h),
            textStyle: TextStyle(fontSize: dim.fs, fontWeight: FontWeight.w500),
            elevation: 0,
            shadowColor: Colors.transparent,
            surfaceTintColor: Colors.transparent,
          ),
          child: loading
              ? SizedBox(
                  width: dim.fs,
                  height: dim.fs,
                  child: CircularProgressIndicator(
                    strokeWidth: 2,
                    color: textColor,
                  ),
                )
              : child,
        ),
      ),
    );
  }
}
