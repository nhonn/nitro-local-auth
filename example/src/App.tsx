import { useCallback, useState } from 'react'
import {
  LocalAuthentication,
  type AuthenticateOptions,
  type AuthenticationResult,
} from 'nitro-local-auth'
import {
  ScrollView,
  ScrollViewContent,
  Text,
  useColorScheme,
  useSafeAreaInsets,
  View,
} from 'nitro-ui-renderer'

import { Button } from './Button'

function read(): [string, string][] {
  const types = LocalAuthentication.getSupportedAuthenticationTypes()
  return [
    ['Has hardware', String(LocalAuthentication.hasHardware())],
    ['Enrolled', String(LocalAuthentication.isEnrolled())],
    ['Supported types', types.length === 0 ? '-' : types.join(', ')],
    ['Enrolled level', LocalAuthentication.getEnrolledLevel()],
    ['Locked out', String(LocalAuthentication.isLockedOut())],
  ]
}

function describeResult(result: AuthenticationResult): string {
  if (result.success) return 'success'
  return result.warning === undefined ? `${result.error}` : `${result.error}: ${result.warning}`
}

export function App() {
  const insets = useSafeAreaInsets()
  const colorScheme = useColorScheme()
  const textColor = colorScheme === 'dark' ? 'white' : 'black'
  const [rows, setRows] = useState(read)
  const [result, setResult] = useState('-')

  const authenticate = useCallback((options: AuthenticateOptions) => {
    setResult('…')
    LocalAuthentication.authenticate(options).then(
      (outcome) => {
        setResult(describeResult(outcome))
        setRows(read())
      },
      (error: unknown) => setResult(String(error)),
    )
  }, [])

  const withFallback = useCallback(
    () =>
      authenticate({ promptMessage: 'Unlock the example', promptSubtitle: 'Device fallback on' }),
    [authenticate],
  )
  const biometricsOnly = useCallback(
    () =>
      authenticate({
        promptMessage: 'Unlock the example',
        promptSubtitle: 'Biometrics only',
        cancelLabel: 'Not now',
        disableDeviceFallback: true,
        biometricsSecurityLevel: 'strong',
      }),
    [authenticate],
  )
  const refresh = useCallback(() => setRows(read()), [])

  return (
    <ScrollView layout={{ flex: 1 }}>
      <ScrollViewContent
        layout={{
          paddingTop: insets.top + 24,
          paddingBottom: insets.bottom + 24,
          paddingHorizontal: 20,
        }}
      >
        <Text fontSize={28} fontWeight="bold" color={textColor}>
          Local Auth
        </Text>
        {[...rows, ['Last result', result] as [string, string]].map(([label, value]) => (
          <View key={label} layout={{ marginTop: 12 }}>
            <Text color={0x666666ff}>{label}</Text>
            <Text fontWeight="semibold" color={textColor}>
              {value}
            </Text>
          </View>
        ))}
        <Button title="Authenticate" onPress={withFallback} />
        <Button title="Authenticate with biometrics only" onPress={biometricsOnly} />
        <Button title="Refresh" onPress={refresh} />
      </ScrollViewContent>
    </ScrollView>
  )
}
