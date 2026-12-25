# Runs on the build machine after "cap add ios". Sets the version, iPhone only, upright only, and adds Apple's privacy file.
require 'xcodeproj'; require 'fileutils'
path = 'ios/App/App.xcodeproj'; proj = Xcodeproj::Project.open(path); app = proj.targets.find { |t| t.name == 'App' } or abort 'App target not found'
FileUtils.cp('native/PrivacyInfo.xcprivacy', 'ios/App/App/PrivacyInfo.xcprivacy')
group = proj.main_group.find_subpath('App', false) or abort 'App group not found'
unless group.files.any? { |f| f.path.to_s.end_with?('PrivacyInfo.xcprivacy') }
  app.resources_build_phase.add_file_reference(group.new_file('PrivacyInfo.xcprivacy'))
end
app.build_configurations.each do |c|
  c.build_settings['MARKETING_VERSION'] = ENV.fetch('APP_VERSION', '1.0.0')
  c.build_settings['CURRENT_PROJECT_VERSION'] = ENV.fetch('BUILD_NUMBER', '1')
  c.build_settings['TARGETED_DEVICE_FAMILY'] = '1'
end
proj.save
plist = 'ios/App/App/Info.plist'; info = Xcodeproj::Plist.read_from_path(plist)
info['CFBundleDisplayName'] = 'Owl & Oracle' # the name under the icon
info['ITSAppUsesNonExemptEncryption'] = false
info['UISupportedInterfaceOrientations'] = ['UIInterfaceOrientationPortrait']
info.delete('UISupportedInterfaceOrientations~ipad')
info['CFBundleShortVersionString'] = '$(MARKETING_VERSION)'; info['CFBundleVersion'] = '$(CURRENT_PROJECT_VERSION)'
info['CFBundleLocalizations'] = %w[en es]
Xcodeproj::Plist.write_to_path(info, plist)
puts "Ready: version #{ENV.fetch('APP_VERSION', '1.0.0')} build #{ENV.fetch('BUILD_NUMBER', '1')}"
