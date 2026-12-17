import 'package:flutter/material.dart';
import '../tokens/tokens.dart';
import '../theme/nk_palette.dart';

class NKDivider extends StatelessWidget {
  final String? label;
  final bool dashed;
  final double thickness;
  final double spacing;
  final Color? color;

  const NKDivider({
    super.key,
    this.label,
    this.dashed = false,
    this.thickness = 1,
    this.spacing = NKSpacing.lg,
    this.color,
  });

  Widget _line(Color lineColor) {
    if (!dashed) {
      return Container(height: thickness, color: lineColor);
    }
    return SizedBox(
      height: thickness,
      width: double.infinity,
      child: CustomPaint(painter: _DashedLinePainter(color: lineColor, thickness: thickness)),
    );
  }

  @override
  Widget build(BuildContext context) {
    final p = NKPalette.of(context);
    final lineColor = color ?? p.neutral200;
    final hasLabel = label != null && label!.isNotEmpty;

    if (!hasLabel) {
      return Padding(
        padding: EdgeInsets.symmetric(vertical: spacing),
        child: _line(lineColor),
      );
    }

    return Padding(
      padding: EdgeInsets.symmetric(vertical: spacing),
      child: Row(
        children: [
          Expanded(child: _line(lineColor)),
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: NKSpacing.md),
            child: Text(
              label!,
              style: TextStyle(fontSize: NKTypography.fontSizeSm, color: p.neutral500),
            ),
          ),
          Expanded(child: _line(lineColor)),
        ],
      ),
    );
  }
}

class _DashedLinePainter extends CustomPainter {
  final Color color;
  final double thickness;

  _DashedLinePainter({required this.color, required this.thickness});

  @override
  void paint(Canvas canvas, Size size) {
    final paint = Paint()
      ..color = color
      ..strokeWidth = thickness;
    const dashWidth = 4.0;
    const dashSpace = 3.0;
    final y = size.height / 2;
    double x = 0;
    while (x < size.width) {
      canvas.drawLine(Offset(x, y), Offset((x + dashWidth).clamp(0, size.width), y), paint);
      x += dashWidth + dashSpace;
    }
  }

  @override
  bool shouldRepaint(covariant _DashedLinePainter oldDelegate) {
    return oldDelegate.color != color || oldDelegate.thickness != thickness;
  }
}
