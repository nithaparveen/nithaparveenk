import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';
import 'package:font_awesome_flutter/font_awesome_flutter.dart';

class ContactSection extends StatelessWidget {
  const ContactSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isDesktop = MediaQuery.of(context).size.width > kDesktopWidth;
    
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        Text('Get In Touch', style: Theme.of(context).textTheme.headlineMedium),
        const Divider(color: kAccentColor, thickness: 3, endIndent: 250),
        const SizedBox(height: 40),
        
        Container(
          constraints: const BoxConstraints(maxWidth: 800),
          child: Text(
            'I\'m currently open to new opportunities and collaborations. Feel free to connect with me on LinkedIn or shoot me an email! I will respond within 24 hours.',
            style: Theme.of(context).textTheme.bodyLarge,
          ),
        ),
        
        const SizedBox(height: 50),
        
        // Classic, centrally aligned contact details
        Wrap(
          spacing: isDesktop ? 50 : 20,
          runSpacing: 30,
          alignment: isDesktop ? WrapAlignment.start : WrapAlignment.center,
          children: const [
            _ContactDetail(
              icon: FontAwesomeIcons.envelope,
              label: 'Email Address',
              value: 'hello@nithaparveen.dev',
            ),
            _ContactDetail(
              icon: FontAwesomeIcons.linkedin,
              label: 'LinkedIn',
              value: '/in/nithaparveen-dev',
            ),
            _ContactDetail(
              icon: FontAwesomeIcons.github,
              label: 'GitHub',
              value: '@nithaparveen',
            ),
          ],
        ),
      ],
    );
  }
}

class _ContactDetail extends StatelessWidget {
  final IconData icon;
  final String label;
  final String value;

  const _ContactDetail({
    required this.icon,
    required this.label,
    required this.value,
  });

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        FaIcon(icon, size: 30, color: kPrimaryColor),
        const SizedBox(height: 10),
        Text(label,
            style: Theme.of(context).textTheme.bodyMedium!.copyWith(
                fontWeight: FontWeight.bold, color: kPrimaryColor)),
        const SizedBox(height: 5),
        Text(value, style: Theme.of(context).textTheme.bodyMedium),
      ],
    );
  }
}