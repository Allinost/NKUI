import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKTagType { primary, success, warning, danger, info, neutral }
enum NKTagVariant { solid, light, outline }
enum NKTagSize { sm, md, lg }

class NKTag extends StatelessWidget {
  final String label;
  final NKTagType type;
  final NKTagVariant variant;
  final NKTagSize size;
  final bool round;
  final VoidCallback? onClose;

  const NKTag({
    super.key,
    required this.label,
    this.type = NKTagType.primary,
    this.variant = NKTagVariant.light,
    this.size = NKTagSize.md,
    this.round = false,
    this.onClose,
  });

  Color _typeColor(NKPalette p) {
    switch (type) {
      case NKTagType.primary:
        return p.primary;
      case NKTagType.success:
        return p.success;
      case NKTagType.warning:
        return p.warning;
      case NKTagType.danger:
        return p.error;
      case NKTagType.info:
        return p.info;
      case NKTagType.neutral:
        return p.brightness == Brightness.dark ? p.neutral700 : p.neutral600;
    }
  }

  Color _onColor(NKPalette p) {
    switch (type) {
      case NKTagType.primary:
        return p.onPrimary;
      case NKTagType.success:
        return p.onSuccess;
      case NKTagType.warning:
        return p.onWarning;
      case NKTagType.danger:
        return p.onError;
      case NKTagType.info:
        return p.onInfo;
      case NKTagType.neutral:
        return p.brightness == Brightness.dark ? p.neutral0 : Colors.white;
    }
  }

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final color = _typeColor(p);
    final onColor = _onColor(p);
    final sizeMap = {
      NKTagSize.sm: (fs: NKTypography.fontSizeXs, py: 1.0, px: 6.0),
      NKTagSize.md: (fs: NKTypography.fontSizeSm, py: 3.0, px: 8.0),
      NKTagSize.lg: (fs: NKTypography.fontSizeBase, py: 5.0, px: 12.0),
    };
    final dim = sizeMap[size]!;

    Color background;
    Color foreground;
    Border? border;
    switch (variant) {
      case NKTagVariant.solid:
        background = color;
        foreground = onColor;
        border = null;
        break;
      case NKTagVariant.light:
        background = color.withValues(alpha: 0.12);
        foreground = color;
        border = null;
        break;
      case NKTagVariant.outline:
        background = Colors.transparent;
        foreground = color;
        border = Border.all(color: color, width: 1);
        break;
    }

    return Container(
      padding: EdgeInsets.symmetric(vertical: dim.py, horizontal: dim.px),
      decoration: BoxDecoration(
        color: background,
        border: border,
        borderRadius: BorderRadius.circular(round ? NKRadius.full : NKRadius.sm),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Text(
            label,
            style: TextStyle(
              fontSize: dim.fs,
              fontWeight: FontWeight.w500,
              color: foreground,
              height: 1.2,
            ),
          ),
          if (onClose != null)
            Semantics(
              button: true,
              label: '关闭',
              child: GestureDetector(
                onTap: onClose,
                child: Padding(
                  padding: const EdgeInsets.only(left: 4),
                  child: Icon(Icons.close, size: dim.fs, color: foreground),
                ),
              ),
            ),
        ],
      ),
    );
  }
}
