import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

enum NKCardVariant { outlined, elevated, flat }

class NKCard extends StatelessWidget {
  final Widget child;
  final NKCardVariant variant;
  final EdgeInsetsGeometry padding;
  final VoidCallback? onTap;
  final double? width;

  const NKCard({
    super.key,
    required this.child,
    this.variant = NKCardVariant.outlined,
    this.padding = const EdgeInsets.all(NKSpacing.lg),
    this.onTap,
    this.width,
  });

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final isDark = p.brightness == Brightness.dark;
    final radius = BorderRadius.circular(NKRadius.md);

    final decoration = BoxDecoration(
      color: p.neutral0,
      borderRadius: radius,
      border: variant == NKCardVariant.outlined ? Border.all(color: p.neutral200) : null,
      boxShadow: variant == NKCardVariant.elevated
          ? [
              BoxShadow(
                color: Colors.black.withValues(alpha: isDark ? 0.4 : 0.08),
                blurRadius: 12,
                offset: const Offset(0, 4),
              ),
            ]
          : null,
    );

    final content = Padding(padding: padding, child: child);

    return Container(
      width: width,
      decoration: decoration,
      child: onTap == null
          ? content
          : Material(
              type: MaterialType.transparency,
              child: InkWell(
                borderRadius: radius,
                onTap: onTap,
                child: content,
              ),
            ),
    );
  }
}
