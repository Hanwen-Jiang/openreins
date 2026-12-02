//go:build windows

package main

// acquireUpLock is a no-op on Windows where flock-based replacement is not used.
func acquireUpLock(_ string, _ bool) (func(), error) {
	return func() {}, nil
}
